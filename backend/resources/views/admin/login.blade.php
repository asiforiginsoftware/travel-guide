@extends('admin.layout')
@section('title', 'Sign in')
@section('content')
<form method="post" action="{{ route('login') }}" class="panel narrow">
    @csrf
    <h1>Sign in</h1>
    <label>Email <input type="email" name="email" value="{{ old('email') }}" required autofocus autocomplete="username"></label>
    <label>Password <input type="password" name="password" required autocomplete="current-password"></label>
    <button class="primary">Sign in</button>
</form>
@endsection
