<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AnnouncementController extends Controller
{
    public function index(): JsonResponse
    {
        $announcements = Announcement::orderByDesc('created_at')->get();

        return response()->json(['announcements' => $announcements]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'priority' => 'nullable|string|max:20',
        ]);

        $announcement = Announcement::create([
            'id' => Str::uuid()->toString(),
            'title' => $request->title,
            'content' => $request->content,
            'priority' => $request->priority ?? 'normal',
        ]);

        return response()->json($announcement, 201);
    }

    public function show($id): JsonResponse
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return response()->json(['message' => 'Pengumuman tidak ditemukan'], 404);
        }

        return response()->json($announcement);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return response()->json(['message' => 'Pengumuman tidak ditemukan'], 404);
        }

        $announcement->update($request->only([
            'title', 'content', 'priority',
        ]));

        return response()->json([
            'message' => 'Pengumuman berhasil diupdate',
            'announcement' => $announcement->fresh(),
        ]);
    }

    public function destroy($id): JsonResponse
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return response()->json(['message' => 'Pengumuman tidak ditemukan'], 404);
        }

        $announcement->delete();

        return response()->json(['message' => 'Pengumuman berhasil dihapus']);
    }
}
