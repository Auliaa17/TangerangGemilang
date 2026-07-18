<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Order::with('items')->where('user_id', $request->user()->id);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $orders = $query->orderByDesc('created_at')->get();

        return response()->json(['orders' => $orders]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.book_id' => 'required|exists:books,id',
            'items.*.qty' => 'required|integer|min:1',
            'customer_name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'address' => 'required|string',
            'notes' => 'nullable|string',
            'payment_method' => 'nullable|string|max:50',
        ]);

        $total = 0;
        $orderItems = [];

        foreach ($request->items as $item) {
            $book = Book::active()->find($item['book_id']);

            if (!$book) {
                return response()->json([
                    'message' => "Buku dengan ID {$item['book_id']} tidak ditemukan atau tidak aktif",
                ], 400);
            }

            if ($book->stock < $item['qty']) {
                return response()->json([
                    'message' => "Stok buku '{$book->title}' tidak mencukupi (tersedia: {$book->stock})",
                ], 400);
            }

            $subtotal = $book->price * $item['qty'];
            $total += $subtotal;

            $orderItems[] = [
                'book_id' => $book->id,
                'book_title' => $book->title,
                'price' => $book->price,
                'qty' => $item['qty'],
                'subtotal' => $subtotal,
            ];
        }

        $order = Order::create([
            'user_id' => $request->user()->id,
            'invoice' => 'INV-' . date('Ymd') . '-' . strtoupper(Str::random(6)),
            'total' => $total,
            'status' => 'dibuat',
            'payment_method' => $request->payment_method,
            'customer_name' => $request->customer_name,
            'phone' => $request->phone,
            'address' => $request->address,
            'notes' => $request->notes,
        ]);

        foreach ($orderItems as $item) {
            $order->items()->create($item);
            Book::where('id', $item['book_id'])->decrement('stock', $item['qty']);
        }

        $order->load('items');

        return response()->json([
            'message' => 'Pesanan berhasil dibuat',
            'order' => $order,
        ], 201);
    }

    public function show($id, Request $request): JsonResponse
    {
        $order = Order::with('items')->where('user_id', $request->user()->id)->find($id);

        if (!$order) {
            return response()->json(['message' => 'Pesanan tidak ditemukan'], 404);
        }

        return response()->json($order);
    }

    public function updateStatus(Request $request, $id): JsonResponse
    {
        $request->validate([
            'status' => 'required|string|in:dibuat,diproses,dikirim,selesai,dibatalkan',
        ]);

        $order = Order::find($id);

        if (!$order) {
            return response()->json(['message' => 'Pesanan tidak ditemukan'], 404);
        }

        if ($request->status === 'dibatalkan' && $order->status !== 'dibatalkan') {
            foreach ($order->items as $item) {
                Book::where('id', $item->book_id)->increment('stock', $item->qty);
            }
        }

        $order->update(['status' => $request->status]);

        return response()->json([
            'message' => 'Status pesanan berhasil diupdate',
            'order' => $order->fresh()->load('items'),
        ]);
    }
}
