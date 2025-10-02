import { 
  Users, 
  TrendingUp, 
  MessageSquare, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Eye,
  MousePointer,
  Mail,
  Calendar
} from 'lucide-react'

export default function AdminDashboard() {
  const stats = [
    {
      name: 'Total Users',
      value: '2,651',
      change: '+12%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      name: 'Page Views',
      value: '45,231',
      change: '+8%',
      changeType: 'increase',
      icon: Eye,
      color: 'bg-green-500'
    },
    {
      name: 'Conversions',
      value: '892',
      change: '+23%',
      changeType: 'increase',
      icon: MousePointer,
      color: 'bg-purple-500'
    },
    {
      name: 'Revenue',
      value: '$89,432',
      change: '-3%',
      changeType: 'decrease',
      icon: DollarSign,
      color: 'bg-yellow-500'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'message',
      title: 'New contact form submission',
      description: 'Sarah Johnson submitted a contact form',
      time: '2 minutes ago',
      icon: Mail
    },
    {
      id: 2,
      type: 'user',
      title: 'New user registration',
      description: 'Michael Chen created an account',
      time: '15 minutes ago',
      icon: Users
    },
    {
      id: 3,
      type: 'conversion',
      title: 'Goal conversion',
      description: 'Newsletter signup completed',
      time: '1 hour ago',
      icon: TrendingUp
    },
    {
      id: 4,
      type: 'message',
      title: 'New contact form submission',
      description: 'Emily Rodriguez submitted a contact form',
      time: '2 hours ago',
      icon: Mail
    }
  ]

  const topPages = [
    { page: '/services', views: 12543, change: '+15%' },
    { page: '/', views: 9876, change: '+8%' },
    { page: '/about', views: 7654, change: '+12%' },
    { page: '/contact', views: 5432, change: '+20%' },
    { page: '/services/seo', views: 3210, change: '+5%' }
  ]

  const upcomingTasks = [
    {
      id: 1,
      title: 'Review Q4 marketing campaign',
      dueDate: 'Today',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Update website content',
      dueDate: 'Tomorrow',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Client presentation preparation',
      dueDate: 'Dec 15',
      priority: 'high'
    },
    {
      id: 4,
      title: 'Social media content planning',
      dueDate: 'Dec 18',
      priority: 'low'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your website.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <div className="flex items-center">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <div className={`ml-2 flex items-center text-sm ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.changeType === 'increase' ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4" />
                      )}
                      <span>{stat.change}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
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
              {recentActivity.map((activity) => {
                const Icon = activity.icon
                return (
                  <div key={activity.id} className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <Icon className="h-4 w-4 text-primary-600" />
                      </div>
                    </div>
                    <div className="ml-3 flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Top Pages */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Top Pages</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topPages.map((page, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{page.page}</p>
                    <p className="text-sm text-gray-600">{page.views.toLocaleString()} views</p>
                  </div>
                  <div className="text-sm text-green-600 font-medium">
                    {page.change}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Tasks */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Tasks</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      task.priority === 'high' ? 'bg-red-500' :
                      task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{task.title}</p>
                      <p className="text-xs text-gray-600">Due: {task.dueDate}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' :
                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {task.priority}
                  </span>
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
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <MessageSquare className="h-5 w-5 text-primary-600 mr-3" />
                  <span className="text-sm font-medium text-gray-900">View Messages</span>
                </div>
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-primary-600 mr-3" />
                  <span className="text-sm font-medium text-gray-900">Manage Users</span>
                </div>
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-primary-600 mr-3" />
                  <span className="text-sm font-medium text-gray-900">Schedule Content</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}