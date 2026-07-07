<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgramController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Program::where('is_active', true);

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        return response()->json($query->get());
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:50',
            'description' => 'nullable|string',
            'price' => 'required|integer',
            'duration' => 'nullable|string|max:100',
            'schedule' => 'nullable|string',
            'quota' => 'nullable|integer',
            'coach' => 'nullable|string|max:255',
        ]);

        $program = Program::create([
            'name' => $request->name,
            'category' => $request->category,
            'description' => $request->description,
            'price' => $request->price,
            'duration' => $request->duration,
            'schedule' => $request->schedule,
            'quota' => $request->quota ?? 20,
            'registered' => 0,
            'coach' => $request->coach,
            'is_active' => true,
        ]);

        return response()->json($program, 201);
    }

    public function show($id): JsonResponse
    {
        $program = Program::find($id);

        if (!$program) {
            return response()->json(['message' => 'Program tidak ditemukan'], 404);
        }

        return response()->json($program);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $program = Program::find($id);

        if (!$program) {
            return response()->json(['message' => 'Program tidak ditemukan'], 404);
        }

        $fields = ['name', 'category', 'description', 'price', 'duration', 'schedule', 'quota', 'coach', 'is_active'];
        $data = $request->only($fields);
        $program->update($data);

        return response()->json([
            'message' => 'Program berhasil diupdate',
            'program' => $program->fresh(),
        ]);
    }

    public function destroy($id): JsonResponse
    {
        $program = Program::find($id);

        if (!$program) {
            return response()->json(['message' => 'Program tidak ditemukan'], 404);
        }

        $program->delete();

        return response()->json(['message' => 'Program berhasil dihapus']);
    }
}
