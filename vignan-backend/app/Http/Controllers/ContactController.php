<?php

namespace App\Http\Controllers;

use App\Mail\AdminNotification;
use App\Mail\SenderAutoResponder;
use App\Models\ContactSubmission;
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
        ]);

        // Save to DB
        ContactSubmission::create($data);

        // Send Emails
        try {
            // To Admin
            $adminEmail = env('ADMIN_NOTIFICATION_EMAIL', config('mail.from.address'));
            Mail::to($adminEmail)->send(new AdminNotification($data, 'General Contact Enquiry'));

            // To Sender
            Mail::to($data['email'])->send(new SenderAutoResponder($data['name'], 'Contact Enquiry'));
        } catch (\Exception $e) {
            \Log::error("Contact Mail failed: " . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => 'Enquiry sent successfully'
        ]);
    }
}
