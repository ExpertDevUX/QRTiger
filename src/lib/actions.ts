'use server';

import { redirect } from 'next/navigation';

export async function loginAction() {
  // In a real application, you would validate credentials here.
  // For this demo, we'll just simulate a successful login.
  redirect('/admin/dashboard');
}

export async function logoutAction() {
  redirect('/');
}
