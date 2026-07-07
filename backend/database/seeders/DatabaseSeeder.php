<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\Schedule;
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

        $schedules = [
            ['title' => 'Putra/Putri A Senior', 'category' => 'Senior', 'day' => 'Selasa', 'time_start' => '17:00', 'time_end' => '20:00', 'location' => 'GOR PWS', 'coach' => 'Bambang Siswantoro'],
            ['title' => 'Putri C', 'category' => 'Putri C', 'day' => 'Rabu', 'time_start' => '17:30', 'time_end' => '20:30', 'location' => 'GOR Sudirman', 'coach' => 'Muhammad Rifki'],
            ['title' => 'Putra/Putri C', 'category' => 'Putra/Putri C', 'day' => 'Kamis', 'time_start' => '16:00', 'time_end' => '18:00', 'location' => 'GOR PWS', 'coach' => 'Arif Rohman Habibie'],
            ['title' => 'Putri B', 'category' => 'Putri B', 'day' => 'Kamis', 'time_start' => '16:00', 'time_end' => '19:00', 'location' => 'GOR PWS', 'coach' => 'Muhammad Rifki'],
            ['title' => 'Putri A', 'category' => 'Putri A', 'day' => 'Kamis', 'time_start' => '17:00', 'time_end' => '19:30', 'location' => 'GOR PWS', 'coach' => 'Bambang Siswantoro'],
            ['title' => 'Putra/Putri C', 'category' => 'Putra/Putri C', 'day' => 'Sabtu', 'time_start' => '11:00', 'time_end' => '14:00', 'location' => 'GOR PWS', 'coach' => 'Arif Rohman Habibie'],
            ['title' => 'Putra/Putri B', 'category' => 'Putra/Putri B', 'day' => 'Sabtu', 'time_start' => '13:00', 'time_end' => '15:30', 'location' => 'GOR PWS', 'coach' => 'Muhammad Rifki'],
            ['title' => 'Putra/Putri A', 'category' => 'Putra/Putri A', 'day' => 'Sabtu', 'time_start' => '14:00', 'time_end' => '17:00', 'location' => 'GOR PWS', 'coach' => 'Bambang Siswantoro'],
            ['title' => 'Putra/Putri C', 'category' => 'Putra/Putri C', 'day' => 'Minggu', 'time_start' => '11:00', 'time_end' => '14:00', 'location' => 'GOR PWS', 'coach' => 'Arif Rohman Habibie'],
            ['title' => 'Putra/Putri B', 'category' => 'Putra/Putri B', 'day' => 'Minggu', 'time_start' => '13:00', 'time_end' => '15:30', 'location' => 'GOR PWS', 'coach' => 'Muhammad Rifki'],
            ['title' => 'Putra/Putri A', 'category' => 'Putra/Putri A', 'day' => 'Minggu', 'time_start' => '14:00', 'time_end' => '17:00', 'location' => 'GOR PWS', 'coach' => 'Bambang Siswantoro'],
        ];

        foreach ($schedules as $s) {
            Schedule::create([
                'id' => Str::uuid()->toString(),
                'title' => $s['title'],
                'category' => $s['category'],
                'day' => $s['day'],
                'time_start' => $s['time_start'],
                'time_end' => $s['time_end'],
                'location' => $s['location'],
                'coach' => $s['coach'],
            ]);
        }

        Announcement::create([
            'id' => Str::uuid()->toString(),
            'title' => 'Pendaftaran Atlet Baru Dibuka!',
            'content' => 'Toko Buku Aul menghadirkan promo spesial untuk setiap pembelian buku. Dapatkan diskon menarik!',
            'priority' => 'penting',
        ]);

        Announcement::create([
            'id' => Str::uuid()->toString(),
            'title' => 'Jadwal Seleksi Bulan Juli 2026',
            'content' => 'Koleksi buku terbaru sudah tersedia. Temukan berbagai judul buku menarik dari penulis terkenal.',
            'priority' => 'penting',
        ]);

        Announcement::create([
            'id' => Str::uuid()->toString(),
            'title' => 'Selamat kepada Tim U-16!',
            'content' => 'Temukan pengalaman membaca yang menyenangkan bersama Toko Buku Aul. Buku berkualitas dengan harga terbaik.',
            'priority' => 'normal',
        ]);
    }
}
