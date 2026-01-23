<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReservationRequest;
use App\Models\Reservation;

class PublicReservationController extends Controller
{
   public function store()
{
    dd('RESERVATION HIT');


    \App\Models\Reservation::create([
        'name'    => 'TEST USER',
        'phone'   => '0770000000',
        'email'   => 'test@test.com',
        'date'    => now()->toDateString(),
        'time'    => now()->format('H:i:s'),
        'guests'  => 2,
        'note'    => 'test reservation',
        'status'  => 'pending',
        'channel' => 'WEB',
    ]);

    return response()->json(['message' => 'FORCE INSERT OK'], 201);
}

}
