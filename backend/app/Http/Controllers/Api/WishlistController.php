<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $wishlists = Wishlist::with('book.category')
            ->where('user_id', $request->user()->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json(['wishlists' => $wishlists]);
    }

    public function toggle(Request $request): JsonResponse
    {
        $request->validate([
            'book_id' => 'required|exists:books,id',
        ]);

        $userId = $request->user()->id;
        $bookId = $request->book_id;

        $existing = Wishlist::where('user_id', $userId)
            ->where('book_id', $bookId)
            ->first();

        if ($existing) {
            $existing->delete();

            return response()->json(['message' => 'Buku dihapus dari wishlist', 'wishlisted' => false]);
        }

        Wishlist::create([
            'user_id' => $userId,
            'book_id' => $bookId,
        ]);

        return response()->json(['message' => 'Buku ditambahkan ke wishlist', 'wishlisted' => true], 201);
    }
}
