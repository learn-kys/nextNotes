import DashboardPage from '@/components/Dashboard';
import { headers } from 'next/headers';

export default async function TestingPage() {
    // header payload from headers object
    const headerPayload = headers();

    const response = await fetch('http://localhost:3000/api/getnotes', {
        headers: {
            'Cookie': (await headerPayload).get('cookie') || '', // cookie from header payload
        }
    });

    const data = await response.json();

    return (
        <DashboardPage notes={data.notes} />
    )
}