<script>
	import { authenticate } from '../auth.remote'
</script>

<form {...authenticate}>
	<label for="email">E-mail</label>
	<input type="text" name="email" placeholder="you@example.com" />

	<label for="password">Password</label>
	<input type="password" name="password" placeholder="password" />
	<button type="submit">Log in</button>
</form>

<style>
	form {
		display: grid;
		gap: 0.5rem;
		max-width: 20ch;
	}
</style>
