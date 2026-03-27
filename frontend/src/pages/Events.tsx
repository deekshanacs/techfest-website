import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Filter, Calendar, Users, Trophy, Clock, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

const Events = () => {
  const { user } = useAuth()
  const [events, setEvents] = useState([])
  const [filteredEvents, setFilteredEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date')

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'workshop', label: 'Workshops' },
    { value: 'competition', label: 'Competitions' },
    { value: 'seminar', label: 'Seminars' },
    { value: 'exhibition', label: 'Exhibitions' },
    { value: 'hackathon', label: 'Hackathons' },
    { value: 'guest-lecture', label: 'Guest Lectures' }
  ]

  useEffect(() => {
    // Simulate fetching events
    const mockEvents = [
      {
        id: 1,
        title: 'Robotic Innovation Challenge',
        category: 'competition',
        date: '2024-04-15',
        time: '10:00 AM - 5:00 PM',
        venue: 'Main Auditorium',
        description: 'Build the future with cutting-edge robotics technology',
        capacity: 50,
        registered: 23,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1533779283484-8ad4940aa3a7?w=500'
      },
      {
        id: 2,
        title: 'AI & Machine Learning Workshop',
        category: 'workshop',
        date: '2024-04-16',
        time: '2:00 PM - 6:00 PM',
        venue: 'Tech Lab 1',
        description: 'Learn the fundamentals of AI and ML from industry experts',
        capacity: 30,
        registered: 15,
        isFeatured: false,
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500'
      },
      {
        id: 3,
        title: 'Tech Expo 2024',
        category: 'exhibition',
        date: '2024-04-17',
        time: '9:00 AM - 6:00 PM',
        venue: 'Exhibition Hall',
        description: 'Explore the latest in technology and innovation',
        capacity: 200,
        registered: 150,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500'
      },
      {
        id: 4,
        title: 'Cyber Security Seminar',
        category: 'seminar',
        date: '2024-04-15',
        time: '3:00 PM - 4:30 PM',
        venue: 'Seminar Room A',
        description: 'Understanding modern cyber threats and protection strategies',
        capacity: 100,
        registered: 85,
        isFeatured: false,
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500'
      },
      {
        id: 5,
        title: '24-Hour Hackathon',
        category: 'hackathon',
        date: '2024-04-16',
        time: '10:00 AM - 10:00 AM',
        venue: 'Innovation Center',
        description: 'Code, create, and compete in this intense 24-hour challenge',
        capacity: 100,
        registered: 75,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500'
      },
      {
        id: 6,
        title: 'Future of Robotics Guest Lecture',
        category: 'guest-lecture',
        date: '2024-04-17',
        time: '11:00 AM - 12:30 PM',
        venue: 'Main Auditorium',
        description: 'Hear from leading robotics expert Dr. Sarah Johnson',
        capacity: 150,
        registered: 120,
        isFeatured: false,
        image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=500'
      }
    ]

    setEvents(mockEvents)
    setFilteredEvents(mockEvents)
    setLoading(false)
  }, [])

  useEffect(() => {
    let filtered = events

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(event => event.category === categoryFilter)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.date) - new Date(b.date)
        case 'name':
          return a.title.localeCompare(b.title)
        case 'capacity':
          return b.capacity - a.capacity
        default:
          return 0
      }
    })

    setFilteredEvents(filtered)
  }, [searchTerm, categoryFilter, sortBy, events])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const isEventFull = (event) => event.registered >= event.capacity
  const isUserRegistered = (eventId) => user?.events?.includes(eventId)

  const handleRegister = (eventId) => {
    // Simulate registration
    console.log(`Registering for event ${eventId}`)
    // In a real app, this would make an API call
  }

  const handleUnregister = (eventId) => {
    // Simulate unregistration
    console.log(`Unregistering from event ${eventId}`)
    // In a real app, this would make an API call
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-techfest-primary"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-gradient mb-4">Events & Competitions</h1>
        <p className="text-xl text-gray-300">Discover exciting events happening during TechFest 3.0</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white/5 border-white/20 text-white placeholder-gray-400"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white appearance-none focus:outline-none focus:ring-2 focus:ring-techfest-primary/50"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value} className="bg-techfest-dark text-white">
                {category.label}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white appearance-none focus:outline-none focus:ring-2 focus:ring-techfest-primary/50"
          >
            <option value="date" className="bg-techfest-dark text-white">Sort by Date</option>
            <option value="name" className="bg-techfest-dark text-white">Sort by Name</option>
            <option value="capacity" className="bg-techfest-dark text-white">Sort by Capacity</option>
          </select>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
      >
        <Card className="card-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <Calendar className="w-8 h-8 text-techfest-primary" />
              <span>Total Events</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-white">{filteredEvents.length}</p>
          </CardContent>
        </Card>

        <Card className="card-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-techfest-neon" />
              <span>Registered</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-white">{user?.events?.length || 0}</p>
          </CardContent>
        </Card>

        <Card className="card-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <Trophy className="w-8 h-8 text-white" />
              <span>Featured</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-white">{filteredEvents.filter(e => e.isFeatured).length}</p>
          </CardContent>
        </Card>

        <Card className="card-glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3">
              <MapPin className="w-8 h-8 text-techfest-primary" />
              <span>Venues</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-white">{new Set(filteredEvents.map(e => e.venue)).size}</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Events Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <Card className={`card-glass hover:glow-hover transition-all duration-300 h-full ${event.isFeatured ? 'border-techfest-primary/50' : ''}`}>
              {event.isFeatured && (
                <div className="absolute top-4 right-4 bg-techfest-primary/90 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                  Featured
                </div>
              )}
              
              <div className="relative overflow-hidden rounded-t-xl">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {event.category.replace('-', ' ').toUpperCase()}
                </div>
              </div>
              
              <CardContent className="pt-4">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    isEventFull(event) 
                      ? 'bg-red-500/20 text-red-400 border border-red-500/50' 
                      : isUserRegistered(event.id)
                        ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                        : 'bg-techfest-primary/20 text-techfest-primary border border-techfest-primary/50'
                  }`}>
                    {isEventFull(event) ? 'FULL' : isUserRegistered(event.id) ? 'REGISTERED' : 'AVAILABLE'}
                  </span>
                </div>
                
                <p className="text-gray-400 mb-4 text-sm">{event.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-gray-300 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(event.date)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{event.venue}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-white/20 pt-3">
                  <div className="text-sm text-gray-400">
                    {event.registered}/{event.capacity} registered
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2 mr-4">
                    <div 
                      className="bg-techfest-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-4">
                  {isUserRegistered(event.id) ? (
                    <Button 
                      variant="outline" 
                      className="flex-1 border-red-500/50 text-red-400 hover:bg-red-500/10"
                      onClick={() => handleUnregister(event.id)}
                    >
                      Unregister
                    </Button>
                  ) : (
                    <Button 
                      className="flex-1"
                      disabled={isEventFull(event)}
                      onClick={() => handleRegister(event.id)}
                    >
                      {isEventFull(event) ? 'Event Full' : 'Register Now'}
                    </Button>
                  )}
                  <Button variant="outline" className="border-techfest-primary/50 text-techfest-primary hover:bg-techfest-primary/10">
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {filteredEvents.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">🤖</div>
          <h3 className="text-2xl font-bold text-white mb-2">No Events Found</h3>
          <p className="text-gray-400">Try adjusting your search criteria or filters</p>
        </motion.div>
      )}
    </div>
  )
}

export default Events