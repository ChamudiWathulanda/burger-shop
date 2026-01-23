<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class DevCors
{
    public function handle(Request $request, Closure $next)
    {
        // ✅ Dev origins (Vite sometimes 5173/5174)
        $origin = $request->headers->get('Origin');

        $allowed = [
            'http://localhost:5173',
            'http://127.0.0.1:5173',
            'http://localhost:5174',
            'http://127.0.0.1:5174',
        ];

        // If Origin not in list, you can still allow all during dev:
        // $allowOrigin = '*';
        $allowOrigin = in_array($origin, $allowed) ? $origin : $allowed[0];

        // ✅ Handle preflight OPTIONS quickly
        if ($request->getMethod() === 'OPTIONS') {
            return response()->json([], 204)
                ->header('Access-Control-Allow-Origin', $allowOrigin)
                ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
                ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With')
                ->header('Access-Control-Max-Age', '86400');
        }

        $response = $next($request);

        return $response
            ->header('Access-Control-Allow-Origin', $allowOrigin)
            ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
            ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    }
}
