import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Users, Trophy, Bot, Rocket, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalEvents: 0,
    registeredEvents: 0,
    upcomingEvents: 0,
    daysUntilFest: 0
  })

  useEffect(() => {
    // Simulate fetching stats
    setStats({
      totalEvents: 15,
      registeredEvents: user?.events.length || 0,
      upcomingEvents: 5,
      daysUntilFest: 45
    })
  }, [user])

  const statsData = [
    {
      title: 'Total Events',
      value: stats.totalEvents,
      icon: Calendar,
      color: 'text-techfest-primary'
    },
    {
      title: 'Registered',
      value: stats.registeredEvents,
      icon: Users,
      color: 'text-techfest-neon'
    },
    {
      title: 'Upcoming',
      value: stats.upcomingEvents,
      icon: Rocket,
      color: 'text-white'
    },
    {
      title: 'Days to Fest',
      value: stats.daysUntilFest,
      icon: Zap,
      color: 'text-techfest-primary'
    }
  ]

  const featuredEvents = [
    {
      id: 1,
      name: 'Robotic Innovation Challenge',
      date: 'Day 1 - 10:00 AM',
      description: 'Build the future with cutting-edge robotics',
      image: 'https://images.unsplash.com/photo-1533779283484-8ad4940aa3a7?w=500'
    },
    {
      id: 2,
      name: 'AI Hackathon',
      date: 'Day 2 - 2:00 PM',
      description: 'Code the next big AI breakthrough',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500'
    },
    {
      id: 3,
      name: 'Tech Expo',
      date: 'Day 3 - All Day',
      description: 'Explore the latest in technology',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold text-gradient mb-4">
          Welcome to TechFest 3.0
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          The ultimate technical fest where innovation meets robotics
        </p>
        <div className="flex justify-center space-x-4">
          <Button className="btn-primary text-lg px-8 py-3">
            Explore Events
          </Button>
          <Button variant="outline" className="text-lg px-8 py-3">
            View Timeline
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="card-glass hover:glow-hover transition-all duration-300">
              <CardHeader className="flex flex-col items-center space-y-2">
                <stat.icon className={`w-12 h-12 ${stat.color} animate-pulse`} />
                <CardTitle className="text-2xl font-bold">{stat.value}</CardTitle>
                <CardDescription className="text-gray-400">{stat.title}</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Featured Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <Card className="card-glass hover:glow-hover transition-all duration-300 h-full">
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={event.image}
                    alt={event.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-techfest-primary/90 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {event.date}
                  </div>
                </div>
                <CardContent className="pt-4">
                  <h3 className="text-xl font-bold text-white mb-2">{event.name}</h3>
                  <p className="text-gray-400 mb-4">{event.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-techfest-primary font-semibold">Register Now</span>
                    <Button variant="outline" className="border-techfest-primary/50 text-techfest-primary hover:bg-techfest-primary/10">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Card className="card-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <Bot className="w-8 h-8 text-techfest-primary" />
              <span>My Events</span>
            </CardTitle>
            <CardDescription>
              View and manage your registered events
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {user?.events.length ? (
                user.events.map((eventId, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-white">Event {eventId}</span>
                    <span className="text-techfest-primary text-sm">Registered</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-400">No events registered yet</p>
              )}
            </div>
            <Button className="w-full mt-4 btn-primary">View All Events</Button>
          </CardContent>
        </Card>

        <Card className="card-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <Trophy className="w-8 h-8 text-techfest-neon" />
              <span>Leaderboard</span>
            </CardTitle>
            <CardDescription>
              See how you rank among participants
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((rank) => (
                <div key={rank} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                  <span className="text-white">Participant {rank}</span>
                  <span className="text-techfest-neon font-semibold">{100 - rank * 10} pts</span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 border-techfest-neon/50 text-techfest-neon hover:bg-techfest-neon/10">
              View Full Leaderboard
            </Button>
          </CardContent>
        </Card>

        <Card className="card-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <Rocket className="w-8 h-8 text-white" />
              <span>Quick Links</span>
            </CardTitle>
            <CardDescription>
              Essential links for the fest
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start text-left">
              📋 Event Schedule
            </Button>
            <Button variant="outline" className="w-full justify-start text-left">
              🏗️ Workshop Details
            </Button>
            <Button variant="outline" className="w-full justify-start text-left">
              🎤 Guest Speakers
            </Button>
            <Button variant="outline" className="w-full justify-start text-left">
              📍 Venue Information
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Dashboard