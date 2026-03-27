const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Event description is required'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Event category is required'],
    enum: ['workshop', 'competition', 'seminar', 'exhibition', 'hackathon', 'guest-lecture']
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  startTime: {
    type: String,
    required: [true, 'Start time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please use HH:MM format']
  },
  endTime: {
    type: String,
    required: [true, 'End time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please use HH:MM format']
  },
  venue: {
    type: String,
    required: [true, 'Event venue is required'],
    trim: true
  },
  capacity: {
    type: Number,
    required: [true, 'Event capacity is required'],
    min: [1, 'Capacity must be at least 1']
  },
  registeredCount: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  registrationOpen: {
    type: Boolean,
    default: true
  },
  registrationDeadline: {
    type: Date,
    required: [true, 'Registration deadline is required']
  },
  fees: {
    type: Number,
    default: 0
  },
  organizer: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    default: null
  },
  rules: [{
    type: String,
    trim: true
  }],
  prizes: [{
    position: {
      type: Number,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    description: {
      type: String,
      trim: true
    }
  }],
  requirements: [{
    type: String,
    trim: true
  }],
  tags: [{
    type: String,
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// Compound index for efficient querying
eventSchema.index({ category: 1, date: 1 })
eventSchema.index({ isFeatured: 1, date: 1 })
eventSchema.index({ isPublished: 1, registrationOpen: 1 })

// Virtual for duration
eventSchema.virtual('duration').get(function() {
  const start = new Date(`2000-01-01 ${this.startTime}`)
  const end = new Date(`2000-01-01 ${this.endTime}`)
  const diff = end - start
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  return `${hours}h ${minutes}m`
})

// Virtual for day of event
eventSchema.virtual('day').get(function() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[this.date.getDay()]
})

// Static method to find upcoming events
eventSchema.statics.findUpcoming = function() {
  return this.find({
    date: { $gte: new Date() },
    isPublished: true,
    registrationOpen: true
  }).sort({ date: 1, startTime: 1 })
}

// Static method to find featured events
eventSchema.statics.findFeatured = function() {
  return this.find({
    isFeatured: true,
    isPublished: true
  }).sort({ date: 1 }).limit(10)
}

// Static method to find events by category
eventSchema.statics.findByCategory = function(category) {
  return this.find({
    category: category,
    isPublished: true
  }).sort({ date: 1, startTime: 1 })
}

// Instance method to check if registration is open
eventSchema.methods.isRegistrationOpen = function() {
  return this.registrationOpen && new Date() <= this.registrationDeadline && this.registeredCount < this.capacity
}

// Instance method to check if event is full
eventSchema.methods.isFull = function() {
  return this.registeredCount >= this.capacity
}

// Instance method to register user
eventSchema.methods.registerUser = async function(userId) {
  if (this.isFull()) {
    throw new Error('Event is full')
  }
  
  if (!this.isRegistrationOpen()) {
    throw new Error('Registration is closed')
  }

  this.registeredCount += 1
  await this.save()
  
  // Add user to event (this would be handled in the controller)
  return this
}

// Instance method to unregister user
eventSchema.methods.unregisterUser = async function(userId) {
  if (this.registeredCount > 0) {
    this.registeredCount -= 1
    await this.save()
  }
  
  return this
}

module.exports = mongoose.model('Event', eventSchema)