import { AnimatePresence, motion } from 'framer-motion'
import Button from '../../pages/DataAnalytics/components/Button'

export default function CourseStickyCTA({
  courseName = 'this course',
  visible,
  hidden,
  onEnroll,
}) {
  return (
    <AnimatePresence>
      {visible && !hidden ? (
        <motion.div
          className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
        >
          <div className="pointer-events-auto flex w-full max-w-xl items-center justify-between gap-3 rounded-full bg-[color:var(--da-ink)] px-3 py-2 sm:px-4">
            <p className="min-w-0 truncate pl-1 text-sm font-medium text-white/90">
              Ready to start {courseName}?
            </p>
            <Button className="shrink-0 !px-4 !py-2 text-xs" onClick={() => onEnroll()}>
              Enroll Now
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
