import { form, getRequestEvent, query } from '$app/server'
import { error, redirect } from '@sveltejs/kit'
import * as z from 'zod'

// Schema
const LoginSchema = z.object({
	email: z.string(),
	password: z.string()
})

export const authenticate = form(LoginSchema, async (data) => {
	const event = getRequestEvent()

	// Example
	if (data.email !== 'you@example.com' || data.password !== 'password') error(401)

	event.cookies.set('authenticated', 'true', {
		path: '/'
	})

	redirect(302, '/secret')
})

const guard = () => {
	const event = getRequestEvent()
	const authenticated = event.cookies.get('authenticated') === 'true'

	if (!authenticated) redirect(302, '/auth')
}

export const secretMessage = query(async () => {
	guard()
	return 'The cake is a lie'
})
