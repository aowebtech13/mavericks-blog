<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::getConnection()->getDriverName() !== 'mysql') {
            return;
        }
        if (Schema::hasTable('posts') && Schema::hasColumn('posts', 'content')) {
            DB::statement('ALTER TABLE posts MODIFY content LONGTEXT NOT NULL');
        }
    }

    public function down(): void
    {
        if (Schema::getConnection()->getDriverName() !== 'mysql') {
            return;
        }
        if (Schema::hasTable('posts') && Schema::hasColumn('posts', 'content')) {
            DB::statement('ALTER TABLE posts MODIFY content TEXT NOT NULL');
        }
    }
};
