<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    /**
     * Handle contact / enquiry form
     */
    public function send(Request $request)
    {
        $data = $request->validate([
            'name'    => 'required|string|max:100',
            'email'   => 'required|email|max:150',
            'phone'   => 'nullable|string|max:30',
            'company' => 'nullable|string|max:150',
            'message' => 'nullable|string',
            'product' => 'nullable|string'
        ]);

        Mail::raw(
            json_encode($data, JSON_PRETTY_PRINT),
            function ($mail) {
                $mail->to('sales@yourdomain.com')
                     ->subject('New Product Enquiry');
            }
        );

        return response()->json([
            'success' => true,
            'message' => 'Enquiry sent successfully'
        ]);
    }
}
