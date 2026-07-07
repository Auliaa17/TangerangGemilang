<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Registration extends Model
{
    protected $keyType = 'string';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'id', 'user_id', 'full_name', 'birth_date', 'gender', 'address',
        'phone', 'parent_name', 'parent_phone', 'category', 'position',
        'experience', 'school', 'notes', 'status',
    ];
}
