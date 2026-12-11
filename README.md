## Untuk Menjalankan Project ini :
1. php artisan migrate (untuk generate database)
2. php artisan db:seed (untuk generate salah satu scan profile)
3. composer run dev (menjalankan project)

## note : 
1. untuk menjalankan project ini perlu menjalankan ZAProxy dan mengambil apikey dan mendaftarkan link address APInya
2. setelah sudah selesai mendaftarkan apikey dan link address APInya, tambahkan di .env seperti ini
```
ZAP_API_KEY=apikey
ZAP_URL=http://localhost:8080
```