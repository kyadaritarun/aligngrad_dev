import { useEffect, useState } from 'react';
import { learnApi } from '../services/learnApi';

/**
 * Loads live course plans from the learnaligngrad admin backend, falling back
 * cleanly to the static per-course plans if the backend is offline.
 */
export function useCoursePlans(courseSlug, fallbackPlans = [], refreshTrigger = false) {
  const [loaded, setLoaded] = useState({ slug: '', plans: null });

  useEffect(() => {
    if (!courseSlug) return undefined;

    let active = true;
    learnApi
      .fetchCoursePlans(courseSlug)
      .then((data) => {
        if (active && Array.isArray(data?.course?.plans) && data.course.plans.length > 0) {
          setLoaded({ slug: courseSlug, plans: data.course.plans });
        }
      })
      .catch(() => {
        // Keep fallback static plans if API is unreachable.
      });

    return () => {
      active = false;
    };
  }, [courseSlug, refreshTrigger]);

  return loaded.slug === courseSlug && loaded.plans ? loaded.plans : fallbackPlans;
}
