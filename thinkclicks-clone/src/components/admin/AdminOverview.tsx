import React from 'react';
import { Users, FileText, Mail, TrendingUp, Eye, MessageSquare } from 'lucide-react';

const AdminOverview: React.FC = () => {
  const stats = [
    {
      name: 'Total Users',
      value: '1,234',
      change: '+12%',
      changeType: 'increase',
      icon: Users,
    },
    {
      name: 'Page Views',
      value: '45,678',
      change: '+8%',
      changeType: 'increase',
      icon: Eye,
    },
    {
      name: 'Messages',
      value: '89',
      change: '+23%',
      changeType: 'increase',
      icon: MessageSquare,
    },
    {
      name: 'Conversion Rate',
      value: '3.2%',
      change: '+0.5%',
      changeType: 'increase',
      icon: TrendingUp,
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'message',
      content: 'New contact form submission from John Doe',
      time: '2 minutes ago',
    },
    {
      id: 2,
      type: 'user',
      content: 'New user registration: sarah@example.com',
      time: '15 minutes ago',
    },
    {
      id: 3,
      type: 'content',
      content: 'Blog post "Digital Marketing Trends" was published',
      time: '1 hour ago',
    },
    {
      id: 4,
      type: 'message',
      content: 'Contact form submission from Mike Johnson',
      time: '2 hours ago',
    },
    {
      id: 5,
      type: 'user',
      content: 'User profile updated: lisa@example.com',
      time: '3 hours ago',
    },
  ];

  const quickActions = [
    {
      name: 'Add New User',
      description: 'Create a new user account',
      href: '/admin/users',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Create Content',
      description: 'Add new blog post or page',
      href: '/admin/content',
      icon: FileText,
      color: 'bg-green-500',
    },
    {
      name: 'View Messages',
      description: 'Check contact form submissions',
      href: '/admin/messages',
      icon: Mail,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome to your admin dashboard. Here's what's happening with your site.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-2">from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'message' ? 'bg-blue-500' :
                    activity.type === 'user' ? 'bg-green-500' : 'bg-purple-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.content}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.name}
                    href={action.href}
                    className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mr-4`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{action.name}</h3>
                      <p className="text-xs text-gray-500">{action.description}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Website Performance */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Website Performance</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">98.5%</div>
              <div className="text-sm text-gray-500">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">1.2s</div>
              <div className="text-sm text-gray-500">Avg Load Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">95</div>
              <div className="text-sm text-gray-500">Performance Score</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;