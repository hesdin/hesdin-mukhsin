---
title: "Membangun API Aman dengan Laravel"
date: 2026-06-15
excerpt: "Praktik terbaik untuk autentikasi, rate limiting, dan validasi data saat membangun REST API dengan Laravel."
tags: ["Laravel", "API", "Security"]
---

Membangun REST API dengan Laravel sangat mudah — framework ini menyediakan routing, controller, middleware, dan Eloquent secara langsung. Namun, membuatnya *aman* membutuhkan keputusan yang disengaja di setiap lapisan. Di artikel ini, saya akan menjelaskan praktik yang saya gunakan saat mengirimkan API production-grade dengan Laravel.

## 1. Autentikasi: Sanctum vs Passport

Laravel menawarkan dua paket resmi: **Sanctum** untuk SPA dan autentikasi berbasis token, serta **Passport** untuk OAuth2 penuh. Untuk sebagian besar proyek API, saya memilih Sanctum. Lebih sederhana, tidak memerlukan setup server OAuth2 yang berat, dan bekerja dengan baik dengan autentikasi token stateless.

```php
// Buat API token dengan abilities
$token = $user->createToken('api-token', ['read', 'write']);

// Lindungi route
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn () => auth()->user());
});
```

Passport hanya diperlukan saat Anda membutuhkan autentikasi pihak ketiga atau alur OAuth2 yang kompleks. Selain itu, Sanctum menjaga kode tetap ramping.

## 2. Rate Limiting

API tanpa rate limiting rentan terhadap serangan brute-force dan penyalahgunaan. Laravel menyediakan middleware `ThrottleRequests` bawaan. Saya mengonfigurasinya per-endpoint berdasarkan sensitivitas operasi.

```php
// Di RouteServiceProvider atau routes/api.php
RateLimiter::for('api', function (Request $request) {
    return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
});

RateLimiter::for('login', function (Request $request) {
    return Limit::perMinute(5)->by($request->input('email').'|'.$request->ip());
});
```

Terapkan limiter yang lebih ketat pada endpoint autentikasi. Untuk route yang sudah terautentikasi dengan token API yang valid, batas yang lebih tinggi tidak masalah.

## 3. Validasi Input

Jangan pernah mempercayai input klien. Laravel Form Request adalah cara paling bersih untuk memvalidasi dan mengotorisasi request sebelum mencapai controller.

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

Pendekatan ini menjaga controller tetap ramping dan membuat logika validasi dapat digunakan kembali dan mudah diuji.

## 4. Eloquent: Lindungi dari Mass Assignment

Mass assignment adalah salah satu celah keamanan paling umum. Selalu gunakan `$fillable` (allow-list) pada model Anda — jangan pernah `$guarded` dengan array kosong.

```php
class User extends Authenticatable
{
    protected $fillable = ['name', 'email', 'password'];
    // JANGAN: protected $guarded = [];
}
```

Ini mencegah penyerang menyuntikkan body request dengan `is_admin = 1` atau memodifikasi field yang tidak ingin Anda ekspos.

## 5. API Resources untuk Kontrol Output

API Resources bertindak sebagai lapisan transformasi antara model Anda dan respons JSON. Mereka mencegah ekspos field internal seperti password ter-hash, data pivot, atau timestamp yang tidak ingin dilihat klien.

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

Helper `whenLoaded` menghindari N+1 query sambil menjaga respons tetap konsisten.

## 6. HTTPS dan CORS

Di production, paksakan HTTPS. Middleware `TrustProxies` Laravel menangani ini di belakang load balancer. Juga, konfigurasikan CORS di `config/cors.php` untuk membatasi domain mana yang dapat mengakses API Anda.

```php
// config/cors.php
return [
    'paths' => ['api/*'],
    'allowed_origins' => ['https://your-frontend.com'],
    'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE'],
    'allowed_headers' => ['Content-Type', 'Authorization'],
];
```

## 7. Logging dan Monitoring

Jangan mencatat field sensitif seperti password atau token. Gunakan `$hidden` pada model dan selalu bersihkan data request sebelum logging. Integrasikan alat seperti Laravel Telescope (development) atau Sentry (production) untuk pelacakan error.

## Penutup

Keamanan bukan fitur yang ditambahkan di akhir — ini adalah pola pikir yang diterapkan di setiap lapisan. Dengan Laravel, alatnya sudah tersedia: Sanctum, Form Requests, API Resources, rate limiting, dan CORS. Tantangannya adalah menggunakannya secara konsisten dan meninjau setiap endpoint dengan perspektif penyerang sebelum rilis.
