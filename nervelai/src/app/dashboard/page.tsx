'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutGrid,
  Sparkles,
  Bookmark,
  Clock,
  Cpu,
  FlaskConical,
  Save,
  ArrowRight,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getFeaturedProjects } from '@/data/projects';
import Link from 'next/link';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const categoryGradients: Record<string, string> = {
  'Smart Home': 'from-blue-500 to-indigo-600',
  'Environment': 'from-emerald-500 to-teal-600',
  'Smart Garden': 'from-green-500 to-lime-600',
  'Smart City': 'from-violet-500 to-purple-600',
  'Security': 'from-red-500 to-rose-600',
};

const difficultyColor: Record<string, string> = {
  Beginner: 'bg-green-100 text-green-700',
  Intermediate: 'bg-amber-100 text-amber-700',
  Advanced: 'bg-red-100 text-red-700',
};

const stats = [
  { label: 'Projects Explored', value: 12, icon: Cpu, color: 'text-nervel-600 bg-nervel-50' },
  { label: 'Simulations Run', value: 38, icon: FlaskConical, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Components Saved', value: 24, icon: Save, color: 'text-amber-600 bg-amber-50' },
];

const quickActions = [
  {
    title: 'Browse Projects',
    description: 'Explore our curated IoT project catalog',
    href: '/projects',
    icon: LayoutGrid,
    gradient: 'from-nervel-500 to-nervel-700',
    available: true,
  },
  {
    title: 'AI Generator',
    description: 'Create custom projects with AI assistance',
    href: '/ai-generator',
    icon: Sparkles,
    gradient: 'from-purple-500 to-indigo-600',
    available: true,
  },
  {
    title: 'My Saved Projects',
    description: 'Access your bookmarked projects',
    href: '#',
    icon: Bookmark,
    gradient: 'from-amber-500 to-orange-600',
    available: false,
  },
];

const recentActivity = [
  { text: 'Explored Smart Motion Light', time: '2 hours ago', icon: '💡' },
  { text: 'Ran Weather Station simulation', time: '5 hours ago', icon: '🌤️' },
  { text: 'Saved 3 components to wishlist', time: '1 day ago', icon: '📦' },
  { text: 'Generated Smart Plant Monitor via AI', time: '2 days ago', icon: '🤖' },
  { text: 'Completed Line Follower Robot build', time: '3 days ago', icon: '🏁' },
];

export default function DashboardPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const featuredProjects = getFeaturedProjects().slice(0, 3);

  React.useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-nervel-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="mt-2 text-gray-500 text-lg">
            Here&apos;s what&apos;s happening with your IoT journey.
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={item}
              className="glass-card p-6 flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mb-12"
        >
          <motion.h2 variants={item} className="text-xl font-semibold text-gray-900 mb-5 flex items-center gap-2">
            <Zap className="w-5 h-5 text-nervel-600" />
            Quick Actions
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {quickActions.map((action) => (
              <motion.div key={action.title} variants={item}>
                <Link
                  href={action.available ? action.href : '#'}
                  className={`group block relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${
                    action.available
                      ? 'hover:shadow-xl hover:scale-[1.02] cursor-pointer'
                      : 'opacity-75 cursor-not-allowed'
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-300`} />
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 flex items-center gap-2">
                      {action.title}
                      {!action.available && (
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-medium">
                          Coming Soon
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-500">{action.description}</p>
                    {action.available && (
                      <ArrowRight className="w-4 h-4 text-gray-400 mt-3 group-hover:translate-x-1 transition-transform duration-200" />
                    )}
                  </div>
                  <div className="absolute inset-0 rounded-2xl border border-gray-200/80" />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mb-12"
        >
          <motion.div variants={item} className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-nervel-600" />
              Featured Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm text-nervel-600 hover:text-nervel-700 font-medium flex items-center gap-1 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {featuredProjects.map((project) => (
              <motion.div key={project.id} variants={item}>
                <Link href={`/projects/${project.id}`} className="group block">
                  <div className="glass-card overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                    {/* Gradient Image Area */}
                    <div
                      className={`h-40 bg-gradient-to-br ${
                        categoryGradients[project.category] || 'from-gray-400 to-gray-600'
                      } flex items-center justify-center relative`}
                    >
                      <Cpu className="w-12 h-12 text-white/30" />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm">
                          {project.category}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${difficultyColor[project.difficulty]}`}>
                          {project.difficulty}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-semibold text-gray-900 group-hover:text-nervel-600 transition-colors mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {project.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Cpu className="w-3.5 h-3.5" />
                          {project.components.length} parts
                        </span>
                        <span className="font-medium text-nervel-600">
                          {project.totalCost}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h2 variants={item} className="text-xl font-semibold text-gray-900 mb-5 flex items-center gap-2">
            <Clock className="w-5 h-5 text-nervel-600" />
            Recent Activity
          </motion.h2>

          <motion.div variants={item} className="glass-card divide-y divide-gray-100">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                variants={item}
                className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors"
              >
                <span className="text-xl w-8 text-center flex-shrink-0">{activity.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.text}</p>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">{activity.time}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
