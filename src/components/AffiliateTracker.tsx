'use client';

import { useEffect } from 'react';
import { initAffiliateTracking } from '@/lib/affiliate-tracking';

export default function AffiliateTracker() {
  useEffect(() => initAffiliateTracking(), []);
  return null;
}
