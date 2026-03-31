import { NextResponse } from 'next/server';
import checkAuth from '@/actions/checkAuth';

export default async function proxy(request) {
  const { isAuthenticated } = await checkAuth();
  

  if (!isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/bookings', '/rooms/add', '/rooms/my'],
};