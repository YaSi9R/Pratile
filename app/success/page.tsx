'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { Suspense } from 'react';

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const id = searchParams.get('id');

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-8 text-center space-y-6">
                <div className="flex justify-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900">Requirement Posted!</h1>
                    <p className="text-gray-600">
                        We've received your requirement and will start processing it immediately.
                    </p>
                    {id && (
                        <p className="text-sm text-gray-500 font-mono bg-gray-100 py-1 px-3 rounded-full inline-block">
                            ID: {id}
                        </p>
                    )}
                </div>

                <div className="space-y-3 pt-4">
                    <Button
                        onClick={() => router.push('/')}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        Post Another Requirement
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => router.push('/')}
                        className="w-full"
                    >
                        Back to Home
                    </Button>
                </div>
            </Card>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
