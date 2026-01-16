'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CheckPage() {
  const params = useParams();
  const router = useRouter();
  const code = params?.code as string | undefined;

  useEffect(() => {
    if (code) {
      router.replace(`/midman?initialCode=${code}`);
    }
  }, [code, router]);

  return null;
}
