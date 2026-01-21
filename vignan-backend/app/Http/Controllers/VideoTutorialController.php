<?php

namespace App\Http\Controllers;

use App\Models\VideoTutorial;
use Illuminate\Http\Request;

class VideoTutorialController extends Controller
{
    public function index()
    {
        return response()->json(VideoTutorial::all());
    }

    public function show($id)
    {
        $video = VideoTutorial::find($id);
        if (!$video) {
            return response()->json(['message' => 'Video not found'], 404);
        }
        return response()->json($video);
    }
}
