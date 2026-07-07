<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Qna;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class QnaController extends Controller
{
    public function index(): JsonResponse
    {
        $qnas = Qna::orderByDesc('created_at')->get();

        return response()->json(['qna' => $qnas]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'question' => 'required|string',
        ]);

        $qna = Qna::create([
            'id' => Str::uuid()->toString(),
            'name' => $request->name,
            'question' => $request->question,
        ]);

        return response()->json(['qna' => $qna], 201);
    }

    public function show($id): JsonResponse
    {
        $qna = Qna::find($id);

        if (!$qna) {
            return response()->json(['message' => 'Pertanyaan tidak ditemukan'], 404);
        }

        return response()->json($qna);
    }

    public function answer(Request $request, $id): JsonResponse
    {
        $request->validate([
            'answer' => 'required|string',
        ]);

        $qna = Qna::find($id);

        if (!$qna) {
            return response()->json(['message' => 'Pertanyaan tidak ditemukan'], 404);
        }

        $qna->update([
            'answer' => $request->answer,
            'answered_at' => now(),
        ]);

        return response()->json([
            'message' => 'Jawaban berhasil disimpan',
            'qna' => $qna->fresh(),
        ]);
    }

    public function destroy($id): JsonResponse
    {
        $qna = Qna::find($id);

        if (!$qna) {
            return response()->json(['message' => 'Pertanyaan tidak ditemukan'], 404);
        }

        $qna->delete();

        return response()->json(['message' => 'Pertanyaan berhasil dihapus']);
    }
}
