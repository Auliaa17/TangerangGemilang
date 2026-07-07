<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Schedule;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ScheduleController extends Controller
{
    public function index(): JsonResponse
    {
        $schedules = Schedule::orderByRaw("FIELD(day, 'Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu')")
            ->orderBy('time_start')
            ->get();

        return response()->json($schedules);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:50',
            'day' => 'required|string|max:20',
            'time_start' => 'required|string|max:10',
            'time_end' => 'required|string|max:10',
            'location' => 'nullable|string|max:255',
            'coach' => 'required|string|max:255',
        ]);

        $schedule = Schedule::create([
            'id' => Str::uuid()->toString(),
            'title' => $request->title,
            'category' => $request->category,
            'day' => $request->day,
            'time_start' => $request->time_start,
            'time_end' => $request->time_end,
            'location' => $request->location ?? 'GOR PWS',
            'coach' => $request->coach,
        ]);

        return response()->json($schedule, 201);
    }

    public function show($id): JsonResponse
    {
        $schedule = Schedule::find($id);

        if (!$schedule) {
            return response()->json(['message' => 'Jadwal tidak ditemukan'], 404);
        }

        return response()->json($schedule);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $schedule = Schedule::find($id);

        if (!$schedule) {
            return response()->json(['message' => 'Jadwal tidak ditemukan'], 404);
        }

        $schedule->update($request->only([
            'title', 'category', 'day', 'time_start', 'time_end', 'location', 'coach',
        ]));

        return response()->json([
            'message' => 'Jadwal berhasil diupdate',
            'schedule' => $schedule->fresh(),
        ]);
    }

    public function destroy($id): JsonResponse
    {
        $schedule = Schedule::find($id);

        if (!$schedule) {
            return response()->json(['message' => 'Jadwal tidak ditemukan'], 404);
        }

        $schedule->delete();

        return response()->json(['message' => 'Jadwal berhasil dihapus']);
    }
}
