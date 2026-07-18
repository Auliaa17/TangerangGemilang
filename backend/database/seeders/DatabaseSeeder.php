<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\Book;
use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'id' => Str::uuid()->toString(),
            'name' => 'Admin Toko Buku Aul',
            'email' => 'admin@tokobukuaul.id',
            'password' => Hash::make('admin123'),
            'phone' => '08111000001',
            'role' => 'admin',
        ]);

        User::create([
            'id' => Str::uuid()->toString(),
            'name' => 'Sandra Dwi',
            'email' => 'sandra@gmail.com',
            'password' => Hash::make('user123'),
            'phone' => '08123456789',
            'role' => 'user',
        ]);

        $categories = [
            ['name' => 'Fiksi', 'slug' => 'fiksi', 'icon' => '📖'],
            ['name' => 'Non-Fiksi', 'slug' => 'non-fiksi', 'icon' => '📚'],
            ['name' => 'Anak', 'slug' => 'anak', 'icon' => '🧸'],
            ['name' => 'Pendidikan', 'slug' => 'pendidikan', 'icon' => '🎓'],
            ['name' => 'Komik', 'slug' => 'komik', 'icon' => '💬'],
            ['name' => 'Novel', 'slug' => 'novel', 'icon' => '📕'],
        ];

        foreach ($categories as $cat) {
            Category::create($cat);
        }

        $books = [
            ['title' => 'Laskar Pelangi', 'author' => 'Andrea Hirata', 'price' => 85000, 'category' => 'Fiksi', 'rating' => 4.8, 'stock' => 50],
            ['title' => 'Bumi Manusia', 'author' => 'Pramoedya Ananta Toer', 'price' => 95000, 'category' => 'Fiksi', 'rating' => 4.7, 'stock' => 35],
            ['title' => 'Atomic Habits', 'author' => 'James Clear', 'price' => 120000, 'category' => 'Non-Fiksi', 'rating' => 4.9, 'stock' => 40],
            ['title' => 'Pulang', 'author' => 'Tere Liye', 'price' => 78000, 'category' => 'Novel', 'rating' => 4.6, 'stock' => 45],
            ['title' => 'Kisah Tanah Jawa', 'author' => 'Bonaventura Genta', 'price' => 92000, 'category' => 'Komik', 'rating' => 4.5, 'stock' => 30],
            ['title' => 'IPA Kelas 6 SD', 'author' => 'Kemendikbud', 'price' => 45000, 'category' => 'Pendidikan', 'rating' => 4.3, 'stock' => 60],
            ['title' => 'Dongeng Anak Nusantara', 'author' => 'Tim GMS', 'price' => 65000, 'category' => 'Anak', 'rating' => 4.8, 'stock' => 55],
            ['title' => 'Ronggeng Dukuh Paruk', 'author' => 'Ahmad Tohari', 'price' => 88000, 'category' => 'Fiksi', 'rating' => 4.6, 'stock' => 25],
            ['title' => 'Sapiens', 'author' => 'Yuval Noah Harari', 'price' => 135000, 'category' => 'Non-Fiksi', 'rating' => 4.7, 'stock' => 20],
            ['title' => 'Si Kancil & Buaya', 'author' => 'Buku Cerita', 'price' => 35000, 'category' => 'Anak', 'rating' => 4.4, 'stock' => 70],
            ['title' => 'One Piece Vol.1', 'author' => 'Eiichiro Oda', 'price' => 42000, 'category' => 'Komik', 'rating' => 4.9, 'stock' => 40],
            ['title' => 'Matematika SMA', 'author' => 'Kemendikbud', 'price' => 55000, 'category' => 'Pendidikan', 'rating' => 4.2, 'stock' => 50],
        ];

        foreach ($books as $b) {
            $cat = Category::where('slug', strtolower($b['category']))->first();
            Book::create([
                'title' => $b['title'],
                'author' => $b['author'],
                'description' => "Buku {$b['title']} karya {$b['author']}. Buku berkualitas dengan harga terbaik.",
                'price' => $b['price'],
                'category_id' => $cat->id,
                'stock' => $b['stock'],
                'rating' => $b['rating'],
            ]);
        }

        Announcement::create([
            'id' => Str::uuid()->toString(),
            'title' => 'Promo Spesial!',
            'content' => 'Toko Buku Aul menghadirkan promo spesial untuk setiap pembelian buku. Dapatkan diskon menarik untuk setiap pembelian!',
            'priority' => 'penting',
        ]);

        Announcement::create([
            'id' => Str::uuid()->toString(),
            'title' => 'Koleksi Buku Baru!',
            'content' => 'Koleksi buku terbaru sudah tersedia. Temukan berbagai judul buku menarik dari penulis terkenal.',
            'priority' => 'penting',
        ]);

        Announcement::create([
            'id' => Str::uuid()->toString(),
            'title' => 'Selamat Membaca!',
            'content' => 'Temukan pengalaman membaca yang menyenangkan bersama Toko Buku Aul. Buku berkualitas dengan harga terbaik.',
            'priority' => 'normal',
        ]);
    }
}
