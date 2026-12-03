---
title: "Building Secure APIs with Laravel"
date: 2026-06-15
excerpt: "Best practices for authentication, rate limiting, and data validation when building REST APIs with Laravel."
tags: ["Laravel", "API", "Security"]
---

Building a REST API with Laravel is straightforward — the framework gives you routing, controllers, middleware, and Eloquent out of the box. But making it *secure* requires deliberate choices at every layer. In this article, I will walk through the practices I use when shipping production-grade APIs with Laravel.

## 1. Authentication: Sanctum vs Passport

Laravel offers two official packages: **Sanctum** for SPA and token-based auth, and **Passport** for full OAuth2. For most API projects, I default to Sanctum. It is simpler, does not require heavy OAuth2 server setup, and works well with stateless token authentication.

```php
// Create an API token with abilities
$token = $user->createToken('api-token', ['read', 'write']);

// Protect routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn () => auth()->user());
});
```

Passport only becomes necessary when you need third-party authentication or complex OAuth2 grant flows. Otherwise, Sanctum keeps your codebase lean.

## 2. Rate Limiting

APIs without rate limiting are vulnerable to brute-force attacks and abuse. Laravel provides a built-in `ThrottleRequests` middleware. I configure it per-endpoint based on the sensitivity of the operation.

```php
// In RouteServiceProvider or routes/api.php
RateLimiter::for('api', function (Request $request) {
    return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
});

RateLimiter::for('login', function (Request $request) {
    return Limit::perMinute(5)->by($request->input('email').'|'.$request->ip());
});
```

Apply the stricter limiter to authentication endpoints. For authenticated routes with a valid API token, a higher limit is fine.

## 3. Input Validation

Never trust client input. Laravel Form Requests are the cleanest way to validate and authorize requests before they hit your controller.

```php
class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->tokenCan('write');
    }

    public function rules(): array
    {
        return [
            'product_id' => ['required', 'exists:products,id'],
            'quantity'   => ['required', 'integer', 'min:1', 'max:100'],
            'notes'      => ['nullable', 'string', 'max:500'],
        ];
    }
}
```

This approach keeps controllers thin and makes validation logic reusable and testable.

## 4. Eloquent: Guard Against Mass Assignment

Mass assignment is one of the most common security oversights. Always use `$fillable` (allow-list) on your models — never `$guarded` with an empty array.

```php
class User extends Authenticatable
{
    protected $fillable = ['name', 'email', 'password'];
    // NOT: protected $guarded = [];
}
```

This prevents an attacker from injecting a request body with `is_admin = 1` or modifying fields you did not intend to expose.

## 5. API Resources for Output Control

API Resources act as a transformation layer between your models and the JSON response. They prevent exposing internal fields like hashed passwords, pivot data, or timestamps you do not want the client to see.

```php
class UserResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'    => $this->id,
            'name'  => $this->name,
            'email' => $this->email,
            'roles' => RoleResource::collection($this->whenLoaded('roles')),
        ];
    }
}
```

The `whenLoaded` helper avoids N+1 queries while keeping responses consistent.

## 6. HTTPS and CORS

In production, force HTTPS. Laravel's `TrustProxies` middleware handles this behind load balancers. Also, configure CORS in `config/cors.php` to restrict which domains can access your API.

```php
// config/cors.php
return [
    'paths' => ['api/*'],
    'allowed_origins' => ['https://your-frontend.com'],
    'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE'],
    'allowed_headers' => ['Content-Type', 'Authorization'],
];
```

## 7. Logging and Monitoring

Do not log sensitive fields like passwords or tokens. Use `$hidden` on models and always scrub request data before logging. Integrate a tool like Laravel Telescope (development) or Sentry (production) for error tracking.

## Wrapping Up

Security is not a feature you bolt on at the end — it is a mindset you apply at every layer. With Laravel, the tools are already there: Sanctum, Form Requests, API Resources, rate limiting, and CORS. The challenge is using them consistently and reviewing each endpoint with an attacker's mindset before shipping.
