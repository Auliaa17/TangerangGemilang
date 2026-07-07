<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Registration;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class RegistrationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Registration::query();

        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        $registrations = $query->orderByDesc('created_at')->get();

        return response()->json(['registrations' => $registrations]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'full_name' => 'required|string|max:255',
            'birth_date' => 'required|date',
            'gender' => 'required|string|max:10',
            'address' => 'required|string',
            'phone' => 'required|string|max:20',
            'parent_name' => 'required|string|max:255',
            'parent_phone' => 'required|string|max:20',
            'category' => 'required|string|max:50',
            'position' => 'required|string|max:50',
            'experience' => 'nullable|string|max:50',
            'school' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $registration = Registration::create([
            'id' => Str::uuid()->toString(),
            'user_id' => $request->user_id ?? 'guest',
            'full_name' => $request->full_name,
            'birth_date' => $request->birth_date,
            'gender' => $request->gender,
            'address' => $request->address,
            'phone' => $request->phone,
            'parent_name' => $request->parent_name,
            'parent_phone' => $request->parent_phone,
            'category' => $request->category,
            'position' => $request->position,
            'experience' => $request->experience ?? 'Pemula',
            'school' => $request->school,
            'notes' => $request->notes,
            'status' => 'pending',
        ]);

        return response()->json(['registration' => $registration], 201);
    }

    public function show($id): JsonResponse
    {
        $registration = Registration::find($id);

        if (!$registration) {
            return response()->json(['message' => 'Pendaftaran tidak ditemukan'], 404);
        }

        return response()->json(['registration' => $registration]);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $registration = Registration::find($id);

        if (!$registration) {
            return response()->json(['message' => 'Pendaftaran tidak ditemukan'], 404);
        }

        if ($request->filled('status')) {
            $registration->update(['status' => $request->status]);
        }

        return response()->json([
            'message' => 'Status pendaftaran berhasil diupdate',
            'registration' => $registration->fresh(),
        ]);
    }

    public function destroy($id): JsonResponse
    {
        $registration = Registration::find($id);

        if (!$registration) {
            return response()->json(['message' => 'Pendaftaran tidak ditemukan'], 404);
        }

        $registration->delete();

        return response()->json(['message' => 'Pendaftaran berhasil dihapus']);
    }

    public function mine(Request $request): JsonResponse
    {
        $phone = $request->query('phone');

        if (!$phone) {
            return response()->json(['registrations' => []]);
        }

        $registrations = Registration::where('phone', $phone)->orderByDesc('created_at')->get();

        return response()->json(['registrations' => $registrations]);
    }
}
