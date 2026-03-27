import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, MapPin, Users, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const Timeline = () => {
  const { user } = useAuth()
  const [timeline, setTimeline] = useState([])
  const [activeDay, setActiveDay] = useState(1)

  useEffect(() => {
    // Simulate fetching timeline data
    const mockTimeline = [
      {
        day: 1,
        date: 'April 15, 2024',
        events: [
          {
            id: 1,
            time: '09:00 AM',
            title: 'TechFest 3.0 Opening Ceremony',
            description: 'Welcome address and keynote speech',
            venue: 'Main Auditorium',
            type: 'ceremony',
            color: 'border-techfest-primary'
          },
          {
            id: 2,
            time: '10:00 AM',
            title: 'Robotic Innovation Challenge',
            description: 'Build the future with cutting-edge robotics',
            venue: 'Main Auditorium',
            type: 'competition',
            color: 'border-techfest-neon'
          },
          {
            id: 3,
            time: '12:00 PM',
            title: 'Lunch Break',
            description: 'Networking and refreshments',
            venue: 'Food Court',
            type: 'break',
            color: 'border-white/30'
          },
          {
            id: 4,
            time: '01:00 PM',
            title: 'AI & Machine Learning Workshop',
            description: 'Learn the fundamentals of AI and ML',
            venue: 'Tech Lab 1',
            type: 'workshop',
            color: 'border-techfest-primary'
          },
          {
            id: 5,
            time: '03:00 PM',
            title: 'Cyber Security Seminar',
            description: 'Understanding modern cyber threats',
            venue: 'Seminar Room A',
            type: 'seminar',
            color: 'border-techfest-neon'
          },
          {
            id: 6,
            time: '04:30 PM',
            title: 'Tech Expo 2024 - Day 1',
            description: 'Explore the latest in technology',
            venue: 'Exhibition Hall',
            type: 'exhibition',
            color: 'border-white/30'
          },
          {
            id: 7,
            time: '06:00 PM',
            title: 'Networking Session',
            description: 'Connect with industry professionals',
            venue: 'Lobby Area',
            type: 'networking',
            color: 'border-techfest-primary'
          },
          {
            id: 8,
            time: '08:00 PM',
            title: 'Robotic Innovation Challenge - Finals',
            description: 'Final presentations and judging',
            venue: 'Main Auditorium',
            type: 'competition',
            color: 'border-techfest-neon'
          }
        ]
      },
      {
        day: 2,
        date: 'April 16, 2024',
        events: [
          {
            id: 9,
            time: '09:00 AM',
            title: '24-Hour Hackathon Kickoff',
            description: 'Teams formation and problem statements',
            venue: 'Innovation Center',
            type: 'hackathon',
            color: 'border-techfest-primary'
          },
          {
            id: 10,
            time: '10:00 AM',
            title: 'Tech Expo 2024 - Day 2',
            description: 'More innovations and demos',
            venue: 'Exhibition Hall',
            type: 'exhibition',
            color: 'border-white/30'
          },
          {
            id: 11,
            time: '12:00 PM',
            title: 'Lunch Break',
            description: 'Networking and refreshments',
            venue: 'Food Court',
            type: 'break',
            color: 'border-white/30'
          },
          {
            id: 12,
            time: '01:00 PM',
            title: 'Workshop: Web Development Trends',
            description: 'Latest trends in web development',
            venue: 'Tech Lab 2',
            type: 'workshop',
            color: 'border-techfest-primary'
          },
          {
            id: 13,
            time: '03:00 PM',
            title: 'Guest Lecture: Future of Tech',
            description: 'Insights from industry leaders',
            venue: 'Main Auditorium',
            type: 'lecture',
            color: 'border-techfest-neon'
          },
          {
            id: 14,
            time: '04:30 PM',
            title: 'Tech Expo 2024 - Day 2',
            description: 'Continued exhibitions',
            venue: 'Exhibition Hall',
            type: 'exhibition',
            color: 'border-white/30'
          },
          {
            id: 15,
            time: '06:00 PM',
            title: 'Dinner Break',
            description: 'Evening refreshments',
            venue: 'Food Court',
            type: 'break',
            color: 'border-white/30'
          },
          {
            id: 16,
            time: '07:00 PM',
            title: '24-Hour Hackathon - Progress Check',
            description: 'Mentorship and guidance',
            venue: 'Innovation Center',
            type: 'hackathon',
            color: 'border-techfest-primary'
          },
          {
            id: 17,
            time: '10:00 PM',
            title: 'Tech Expo 2024 - Extended Hours',
            description: 'Late-night tech exploration',
            venue: 'Exhibition Hall',
            type: 'exhibition',
            color: 'border-white/30'
          }
        ]
      },
      {
        day: 3,
        date: 'April 17, 2024',
        events: [
          {
            id: 18,
            time: '09:00 AM',
            title: '24-Hour Hackathon - Final Hours',
            description: 'Last chance to complete projects',
            venue: 'Innovation Center',
            type: 'hackathon',
            color: 'border-techfest-primary'
          },
          {
            id: 19,
            time: '10:00 AM',
            title: 'Tech Expo 2024 - Day 3',
            description: 'Final day of exhibitions',
            venue: 'Exhibition Hall',
            type: 'exhibition',
            color: 'border-white/30'
          },
          {
            id: 20,
            time: '12:00 PM',
            title: 'Lunch Break',
            description: 'Final networking lunch',
            venue: 'Food Court',
            type: 'break',
            color: 'border-white/30'
          },
          {
            id: 21,
            time: '01:00 PM',
            title: 'Future of Robotics Guest Lecture',
            description: 'Hear from leading robotics expert',
            venue: 'Main Auditorium',
            type: 'lecture',
            color: 'border-techfest-neon'
          },
          {
            id: 22,
            time: '02:30 PM',
            title: '24-Hour Hackathon - Final Presentations',
            description: 'Teams present their solutions',
            venue: 'Main Auditorium',
            type: 'hackathon',
            color: 'border-techfest-primary'
          },
          {
            id: 23,
            time: '04:00 PM',
            title: 'Award Ceremony',
            description: 'Recognizing outstanding achievements',
            venue: 'Main Auditorium',
            type: 'ceremony',
            color: 'border-techfest-neon'
          },
          {
            id: 24,
            time: '05:00 PM',
            title: 'TechFest 3.0 Closing Ceremony',
            description: 'Farewell and next year announcement',
            venue: 'Main Auditorium',
            type: 'ceremony',
            color: 'border-techfest-primary'
          }
        ]
      }
    ]

    setTimeline(mockTimeline)
  }, [])

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'ceremony': return <Calendar className="w-5 h-5" />
      case 'competition': return <Zap className="w-5 h-5" />
      case 'workshop': return <Users className="w-5 h-5" />
      case 'seminar': return <Users className="w-5 h-5" />
      case 'exhibition': return <MapPin className="w-5 h-5" />
      case 'lecture': return <Users className="w-5 h-5" />
      case 'hackathon': return <Zap className="w-5 h-5" />
      case 'break': return <Clock className="w-5 h-5" />
      case 'networking': return <Users className="w-5 h-5" />
      default: return <Calendar className="w-5 h-5" />
    }
  }

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'ceremony': return 'text-techfest-primary'
      case 'competition': return 'text-techfest-neon'
      case 'workshop': return 'text-white'
      case 'seminar': return 'text-techfest-primary'
      case 'exhibition': return 'text-white'
      case 'lecture': return 'text-techfest-neon'
      case 'hackathon': return 'text-techfest-primary'
      case 'break': return 'text-gray-400'
      case 'networking': return 'text-techfest-neon'
      default: return 'text-white'
    }
  }

  const getEventTypeBg = (type) => {
    switch (type) {
      case 'ceremony': return 'bg-techfest-primary/10'
      case 'competition': return 'bg-techfest-neon/10'
      case 'workshop': return 'bg-white/5'
      case 'seminar': return 'bg-techfest-primary/10'
      case 'exhibition': return 'bg-white/5'
      case 'lecture': return 'bg-techfest-neon/10'
      case 'hackathon': return 'bg-techfest-primary/10'
      case 'break': return 'bg-gray-500/10'
      case 'networking': return 'bg-techfest-neon/10'
      default: return 'bg-white/5'
    }
  }

  const activeTimeline = timeline.find(t => t.day === activeDay)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-gradient mb-4">Event Timeline</h1>
        <p className="text-xl text-gray-300">Plan your TechFest 3.0 experience</p>
      </motion.div>

      {/* Day Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex justify-center mb-8"
      >
        <div className="bg-techfest-glass backdrop-blur-md border border-white/20 rounded-full p-2 flex space-x-2">
          {timeline.map((day) => (
            <Button
              key={day.day}
              variant={activeDay === day.day ? "default" : "ghost"}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeDay === day.day 
                  ? 'bg-techfest-primary text-techfest-dark font-semibold' 
                  : 'text-gray-300 hover:text-white'
              }`}
              onClick={() => setActiveDay(day.day)}
            >
              Day {day.day}
              <span className="ml-2 text-sm opacity-75">({day.date})</span>
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Timeline Content */}
      {activeTimeline && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="card-glass mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-4">
                <div className="w-4 h-4 bg-techfest-primary rounded-full animate-pulse"></div>
                <span className="text-2xl font-bold">Day {activeTimeline.day} Schedule</span>
                <span className="text-gray-400">({activeTimeline.date})</span>
              </CardTitle>
              <CardDescription>
                {activeTimeline.events.length} events scheduled for today
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-techfest-primary/30"></div>
            
            <div className="space-y-8">
              {activeTimeline.events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-6 w-4 h-4 rounded-full border-4 ${event.color} bg-techfest-dark z-10`}></div>
                  
                  {/* Event card */}
                  <div className={`ml-16 p-6 rounded-xl ${getEventTypeBg(event.type)} border ${event.color} hover:shadow-lg hover:shadow-techfest-primary/20 transition-all duration-300`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${getEventTypeBg(event.type)} border ${event.color}`}>
                          {getEventTypeIcon(event.type)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{event.title}</h3>
                          <p className="text-gray-400 text-sm">{event.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm font-semibold ${getEventTypeColor(event.type)}`}>
                          {event.time}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-300">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.venue}</span>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getEventTypeBg(event.type)} border ${event.color}`}>
                        {event.type.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Day Summary */}
          <Card className="card-glass mt-12">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <Zap className="w-8 h-8 text-techfest-primary" />
                <span>Day {activeTimeline.day} Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-techfest-primary">
                    {activeTimeline.events.filter(e => e.type === 'ceremony').length}
                  </div>
                  <div className="text-gray-400 text-sm">Ceremonies</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-techfest-neon">
                    {activeTimeline.events.filter(e => e.type === 'competition' || e.type === 'hackathon').length}
                  </div>
                  <div className="text-gray-400 text-sm">Competitions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">
                    {activeTimeline.events.filter(e => e.type === 'workshop' || e.type === 'seminar' || e.type === 'lecture').length}
                  </div>
                  <div className="text-gray-400 text-sm">Learning Sessions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">
                    {activeTimeline.events.filter(e => e.type === 'exhibition').length}
                  </div>
                  <div className="text-gray-400 text-sm">Exhibitions</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-12 text-center"
      >
        <h3 className="text-2xl font-bold text-white mb-6">Ready to Join?</h3>
        <div className="flex justify-center space-x-4">
          <Button className="btn-primary text-lg px-8 py-3">
            View All Events
          </Button>
          <Button variant="outline" className="text-lg px-8 py-3 border-techfest-primary/50 text-techfest-primary hover:bg-techfest-primary/10">
            Download Schedule
          </Button>
        </div>
      </motion.div>
    </div>
  )
}

export default Timeline