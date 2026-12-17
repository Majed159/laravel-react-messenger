<?php

use App\Models\Conversation;
use App\Models\Group;
use App\Models\User;

test('returns flat sidebar conversations with ids for users and groups', function () {
    $authenticatedUser = User::factory()->create();
    $otherUser = User::factory()->create();
    $group = Group::factory()->create(['owner_id' => $authenticatedUser->id]);
    $group->users()->attach($authenticatedUser->id);

    $conversations = Conversation::getConnectionsForSidebar($authenticatedUser);

    expect($conversations)->toHaveCount(2)
        ->and($conversations->pluck('id')->all())->toEqualCanonicalizing([
            $otherUser->id,
            $group->id,
        ])
        ->and($conversations->pluck('is_group')->all())->toEqualCanonicalizing([false, true]);
});
