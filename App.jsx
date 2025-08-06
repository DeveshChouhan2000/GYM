import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog.jsx'
import { 
  Users, 
  Edit3, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Trophy, 
  Target, 
  Activity,
  Star,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Dumbbell,
  Heart,
  Zap,
  CheckCircle,
  Clock,
  User,
  Trash2,
  ChefHat,
  Apple,
  Utensils,
  Coffee,
  Cookie,
  Salad
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

function App() {
  const [members, setMembers] = useState([
    {
      id: 1,
      name: 'Devesh Chouhan',
      membershipId: 'GYM001',
      plan: 'Premium',
      planPrice: '₹1,999/month',
      joinDate: '2025-01-01',
      trainer: 'Rohit Singh',
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      progress: 75,
      workoutsCompleted: 24,
      goal: 'Weight Loss',
      dietChart: {
        breakfast: 'Oats with fruits and nuts',
        lunch: 'Grilled chicken with quinoa and vegetables',
        dinner: 'Fish with steamed broccoli',
        snacks: 'Greek yogurt with berries',
        waterIntake: '3 liters',
        calories: '1800 kcal',
        protein: '120g',
        carbs: '150g',
        fats: '60g'
      }
    },
    {
      id: 2,
      name: 'Priya Sharma',
      membershipId: 'GYM002',
      plan: 'Elite',
      planPrice: '₹2,999/month',
      joinDate: '2024-12-15',
      trainer: 'Anita Verma',
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      progress: 90,
      workoutsCompleted: 32,
      goal: 'Muscle Gain',
      dietChart: {
        breakfast: 'Protein smoothie with banana and oats',
        lunch: 'Lean beef with sweet potato and spinach',
        dinner: 'Salmon with brown rice and asparagus',
        snacks: 'Almonds and protein bar',
        waterIntake: '4 liters',
        calories: '2200 kcal',
        protein: '150g',
        carbs: '200g',
        fats: '80g'
      }
    },
    {
      id: 3,
      name: 'Rahul Kumar',
      membershipId: 'GYM003',
      plan: 'Basic',
      planPrice: '₹999/month',
      joinDate: '2025-01-10',
      trainer: 'Self-guided',
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      progress: 45,
      workoutsCompleted: 12,
      goal: 'Fitness',
      dietChart: {
        breakfast: 'Whole grain toast with avocado',
        lunch: 'Chicken salad with mixed greens',
        dinner: 'Grilled vegetables with tofu',
        snacks: 'Fresh fruits and nuts',
        waterIntake: '2.5 liters',
        calories: '1600 kcal',
        protein: '100g',
        carbs: '180g',
        fats: '50g'
      }
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterPlan, setFilterPlan] = useState('all')
  const [editingMember, setEditingMember] = useState(null)
  const [isAddingMember, setIsAddingMember] = useState(false)
  const [viewingDietChart, setViewingDietChart] = useState(null)
  const [editingDietChart, setEditingDietChart] = useState(null)
  const [newMember, setNewMember] = useState({
    name: '',
    plan: '',
    trainer: '',
    goal: ''
  })

  const [stats] = useState({
    totalMembers: 156,
    activeMembers: 142,
    newThisMonth: 23,
    revenue: '₹4,25,000'
  })

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.membershipId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterPlan === 'all' || member.plan.toLowerCase() === filterPlan.toLowerCase()
    return matchesSearch && matchesFilter
  })

  const handleEditMember = (member) => {
    setEditingMember({ ...member })
  }

  const handleSaveMember = () => {
    setMembers(members.map(m => m.id === editingMember.id ? editingMember : m))
    setEditingMember(null)
  }

  const handleDeleteMember = (memberId) => {
    setMembers(members.filter(m => m.id !== memberId))
  }

  const handleViewDietChart = (member) => {
    setViewingDietChart(member)
  }

  const handleEditDietChart = (member) => {
    setEditingDietChart({ ...member })
  }

  const handleSaveDietChart = () => {
    setMembers(members.map(m => m.id === editingDietChart.id ? editingDietChart : m))
    setEditingDietChart(null)
    setViewingDietChart(null)
  }

  const handleAddMember = () => {
    const newId = Math.max(...members.map(m => m.id)) + 1
    const membershipId = `GYM${String(newId).padStart(3, '0')}`
    const planPrices = {
      'Basic': '₹999/month',
      'Premium': '₹1,999/month',
      'Elite': '₹2,999/month'
    }
    
    const memberToAdd = {
      id: newId,
      name: newMember.name,
      membershipId,
      plan: newMember.plan,
      planPrice: planPrices[newMember.plan],
      joinDate: new Date().toISOString().split('T')[0],
      trainer: newMember.trainer,
      status: 'Active',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face`,
      progress: 0,
      workoutsCompleted: 0,
      goal: newMember.goal,
      dietChart: {
        breakfast: '',
        lunch: '',
        dinner: '',
        snacks: '',
        waterIntake: '',
        calories: '',
        protein: '',
        carbs: '',
        fats: ''
      }
    }
    
    setMembers([...members, memberToAdd])
    setNewMember({ name: '', plan: '', trainer: '', goal: '' })
    setIsAddingMember(false)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Elevate Gym
              </h1>
            </motion.div>
            
            <nav className="hidden md:flex items-center space-x-8">
              {['Home', 'Members', 'Plans', 'Trainers', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-purple-400 transition-colors duration-300 font-medium"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
        id="home"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-purple-900/70 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1571019613914-85f342c1d1c5?w=1920&h=1080&fit=crop)'
          }}
        />
        
        <motion.div 
          className="relative z-20 text-center max-w-4xl mx-auto px-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent"
          >
            Push Beyond Limits
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
          >
            Your body can stand almost anything. It's your mind that you have to convince.
          </motion.p>
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <Zap className="w-5 h-5 mr-2" />
              Start Your Journey
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 text-lg font-semibold rounded-full transform transition-all duration-300 hover:scale-105"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Free Trial
            </Button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Stats Dashboard */}
      <motion.section 
        className="py-16 bg-black/50"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Total Members', value: stats.totalMembers, icon: Users, color: 'from-blue-500 to-cyan-500' },
              { label: 'Active Members', value: stats.activeMembers, icon: Activity, color: 'from-green-500 to-emerald-500' },
              { label: 'New This Month', value: stats.newThisMonth, icon: Trophy, color: 'from-yellow-500 to-orange-500' },
              { label: 'Monthly Revenue', value: stats.revenue, icon: Target, color: 'from-purple-500 to-pink-500' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                        <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Members Management Section */}
      <motion.section 
        className="py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="members"
      >
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Member Management
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              Manage your gym members with our advanced dashboard
            </motion.p>
          </motion.div>

          {/* Search and Filter Controls */}
          <motion.div 
            className="flex flex-col md:flex-row gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500"
              />
            </div>
            
            <Select value={filterPlan} onValueChange={setFilterPlan}>
              <SelectTrigger className="w-full md:w-48 bg-gray-900 border-gray-700 text-white">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by plan" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gray-700">
                <SelectItem value="all">All Plans</SelectItem>
                <SelectItem value="basic">Basic</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
                <SelectItem value="elite">Elite</SelectItem>
              </SelectContent>
            </Select>

            <Dialog open={isAddingMember} onOpenChange={setIsAddingMember}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Member
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-900 border-gray-700 text-white">
                <DialogHeader>
                  <DialogTitle>Add New Member</DialogTitle>
                  <DialogDescription>
                    Enter the details for the new gym member.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={newMember.name}
                      onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                      className="bg-gray-800 border-gray-600"
                    />
                  </div>
                  <div>
                    <Label htmlFor="plan">Membership Plan</Label>
                    <Select value={newMember.plan} onValueChange={(value) => setNewMember({...newMember, plan: value})}>
                      <SelectTrigger className="bg-gray-800 border-gray-600">
                        <SelectValue placeholder="Select plan" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="Basic">Basic - ₹999/month</SelectItem>
                        <SelectItem value="Premium">Premium - ₹1,999/month</SelectItem>
                        <SelectItem value="Elite">Elite - ₹2,999/month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="trainer">Assigned Trainer</Label>
                    <Input
                      id="trainer"
                      value={newMember.trainer}
                      onChange={(e) => setNewMember({...newMember, trainer: e.target.value})}
                      className="bg-gray-800 border-gray-600"
                    />
                  </div>
                  <div>
                    <Label htmlFor="goal">Fitness Goal</Label>
                    <Select value={newMember.goal} onValueChange={(value) => setNewMember({...newMember, goal: value})}>
                      <SelectTrigger className="bg-gray-800 border-gray-600">
                        <SelectValue placeholder="Select goal" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="Weight Loss">Weight Loss</SelectItem>
                        <SelectItem value="Muscle Gain">Muscle Gain</SelectItem>
                        <SelectItem value="Fitness">General Fitness</SelectItem>
                        <SelectItem value="Strength">Strength Training</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button 
                    onClick={handleAddMember} 
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    disabled={!newMember.name || !newMember.plan || !newMember.trainer || !newMember.goal}
                  >
                    Add Member
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>

          {/* Members Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <AnimatePresence>
              {filteredMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-purple-500/50 transition-all duration-300 overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-12 h-12 ring-2 ring-purple-500/50">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-white">{member.name}</h3>
                            <p className="text-sm text-gray-400">{member.membershipId}</p>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                size="sm" 
                                variant="outline"
                                className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white"
                                onClick={() => handleEditMember(member)}
                              >
                                <Edit3 className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-gray-900 border-gray-700 text-white">
                              <DialogHeader>
                                <DialogTitle>Edit Member: {member.name}</DialogTitle>
                                <DialogDescription>
                                  Update member information and settings.
                                </DialogDescription>
                              </DialogHeader>
                              {editingMember && (
                                <div className="space-y-4">
                                  <div>
                                    <Label htmlFor="edit-name">Full Name</Label>
                                    <Input
                                      id="edit-name"
                                      value={editingMember.name}
                                      onChange={(e) => setEditingMember({...editingMember, name: e.target.value})}
                                      className="bg-gray-800 border-gray-600"
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="edit-plan">Membership Plan</Label>
                                    <Select 
                                      value={editingMember.plan} 
                                      onValueChange={(value) => setEditingMember({...editingMember, plan: value})}
                                    >
                                      <SelectTrigger className="bg-gray-800 border-gray-600">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent className="bg-gray-800 border-gray-600">
                                        <SelectItem value="Basic">Basic</SelectItem>
                                        <SelectItem value="Premium">Premium</SelectItem>
                                        <SelectItem value="Elite">Elite</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div>
                                    <Label htmlFor="edit-trainer">Assigned Trainer</Label>
                                    <Input
                                      id="edit-trainer"
                                      value={editingMember.trainer}
                                      onChange={(e) => setEditingMember({...editingMember, trainer: e.target.value})}
                                      className="bg-gray-800 border-gray-600"
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="edit-goal">Fitness Goal</Label>
                                    <Input
                                      id="edit-goal"
                                      value={editingMember.goal}
                                      onChange={(e) => setEditingMember({...editingMember, goal: e.target.value})}
                                      className="bg-gray-800 border-gray-600"
                                    />
                                  </div>
                                  <Button 
                                    onClick={handleSaveMember} 
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                                  >
                                    Save Changes
                                  </Button>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button 
                                size="sm" 
                                variant="outline"
                                className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-gray-900 border-gray-700 text-white">
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Member</AlertDialogTitle>
                                <AlertDialogDescription className="text-gray-400">
                                  Are you sure you want to delete {member.name}? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => handleDeleteMember(member.id)}
                                  className="bg-red-600 hover:bg-red-700 text-white"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-400">Plan</span>
                          <Badge 
                            variant="secondary" 
                            className={`${
                              member.plan === 'Elite' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                              member.plan === 'Premium' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                              'bg-gradient-to-r from-blue-500 to-cyan-500'
                            } text-white border-0`}
                          >
                            {member.plan}
                          </Badge>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-400">Trainer</span>
                          <span className="text-sm text-white">{member.trainer}</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-400">Goal</span>
                          <span className="text-sm text-purple-400">{member.goal}</span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-400">Progress</span>
                            <span className="text-sm text-white">{member.progress}%</span>
                          </div>
                          <Progress value={member.progress} className="h-2" />
                        </div>
                        
                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center space-x-1">
                            <Activity className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-gray-400">{member.workoutsCompleted} workouts</span>
                          </div>
                          <Badge 
                            variant={member.status === 'Active' ? 'default' : 'secondary'}
                            className={member.status === 'Active' ? 'bg-green-600 hover:bg-green-700' : ''}
                          >
                            {member.status}
                          </Badge>
                        </div>

                        {/* Diet Chart Button */}
                        <div className="pt-3 border-t border-gray-700">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="w-full border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
                                onClick={() => handleViewDietChart(member)}
                              >
                                <ChefHat className="w-4 h-4 mr-2" />
                                View Diet Chart
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-2xl">
                              <DialogHeader>
                                <DialogTitle className="flex items-center">
                                  <ChefHat className="w-5 h-5 mr-2 text-green-400" />
                                  Diet Chart - {member.name}
                                </DialogTitle>
                                <DialogDescription>
                                  Personal nutrition plan and dietary guidelines
                                </DialogDescription>
                              </DialogHeader>
                              
                              {viewingDietChart && (
                                <div className="space-y-6">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Card className="bg-gray-800 border-gray-600">
                                      <CardContent className="p-4">
                                        <div className="flex items-center mb-3">
                                          <Coffee className="w-5 h-5 mr-2 text-orange-400" />
                                          <h4 className="font-semibold text-white">Breakfast</h4>
                                        </div>
                                        <p className="text-gray-300 text-sm">{viewingDietChart.dietChart.breakfast}</p>
                                      </CardContent>
                                    </Card>

                                    <Card className="bg-gray-800 border-gray-600">
                                      <CardContent className="p-4">
                                        <div className="flex items-center mb-3">
                                          <Utensils className="w-5 h-5 mr-2 text-blue-400" />
                                          <h4 className="font-semibold text-white">Lunch</h4>
                                        </div>
                                        <p className="text-gray-300 text-sm">{viewingDietChart.dietChart.lunch}</p>
                                      </CardContent>
                                    </Card>

                                    <Card className="bg-gray-800 border-gray-600">
                                      <CardContent className="p-4">
                                        <div className="flex items-center mb-3">
                                          <Salad className="w-5 h-5 mr-2 text-purple-400" />
                                          <h4 className="font-semibold text-white">Dinner</h4>
                                        </div>
                                        <p className="text-gray-300 text-sm">{viewingDietChart.dietChart.dinner}</p>
                                      </CardContent>
                                    </Card>

                                    <Card className="bg-gray-800 border-gray-600">
                                      <CardContent className="p-4">
                                        <div className="flex items-center mb-3">
                                          <Apple className="w-5 h-5 mr-2 text-red-400" />
                                          <h4 className="font-semibold text-white">Snacks</h4>
                                        </div>
                                        <p className="text-gray-300 text-sm">{viewingDietChart.dietChart.snacks}</p>
                                      </CardContent>
                                    </Card>
                                  </div>

                                  <Card className="bg-gray-800 border-gray-600">
                                    <CardContent className="p-4">
                                      <h4 className="font-semibold text-white mb-3">Nutritional Information</h4>
                                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <div className="text-center">
                                          <p className="text-2xl font-bold text-green-400">{viewingDietChart.dietChart.calories}</p>
                                          <p className="text-sm text-gray-400">Calories</p>
                                        </div>
                                        <div className="text-center">
                                          <p className="text-2xl font-bold text-blue-400">{viewingDietChart.dietChart.protein}</p>
                                          <p className="text-sm text-gray-400">Protein</p>
                                        </div>
                                        <div className="text-center">
                                          <p className="text-2xl font-bold text-yellow-400">{viewingDietChart.dietChart.carbs}</p>
                                          <p className="text-sm text-gray-400">Carbs</p>
                                        </div>
                                        <div className="text-center">
                                          <p className="text-2xl font-bold text-purple-400">{viewingDietChart.dietChart.fats}</p>
                                          <p className="text-sm text-gray-400">Fats</p>
                                        </div>
                                      </div>
                                      <div className="mt-4 text-center">
                                        <p className="text-lg font-semibold text-cyan-400">{viewingDietChart.dietChart.waterIntake}</p>
                                        <p className="text-sm text-gray-400">Water Intake</p>
                                      </div>
                                    </CardContent>
                                  </Card>

                                  <div className="flex space-x-3">
                                    <Dialog>
                                      <DialogTrigger asChild>
                                        <Button 
                                          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                                          onClick={() => handleEditDietChart(member)}
                                        >
                                          <Edit3 className="w-4 h-4 mr-2" />
                                          Edit Diet Chart
                                        </Button>
                                      </DialogTrigger>
                                      <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-3xl max-h-[80vh] overflow-y-auto">
                                        <DialogHeader>
                                          <DialogTitle>Edit Diet Chart - {member.name}</DialogTitle>
                                          <DialogDescription>
                                            Update the personal nutrition plan and dietary guidelines
                                          </DialogDescription>
                                        </DialogHeader>
                                        
                                        {editingDietChart && (
                                          <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                              <div>
                                                <Label htmlFor="edit-breakfast">Breakfast</Label>
                                                <Textarea
                                                  id="edit-breakfast"
                                                  value={editingDietChart.dietChart.breakfast}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, breakfast: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  rows={3}
                                                />
                                              </div>
                                              <div>
                                                <Label htmlFor="edit-lunch">Lunch</Label>
                                                <Textarea
                                                  id="edit-lunch"
                                                  value={editingDietChart.dietChart.lunch}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, lunch: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  rows={3}
                                                />
                                              </div>
                                              <div>
                                                <Label htmlFor="edit-dinner">Dinner</Label>
                                                <Textarea
                                                  id="edit-dinner"
                                                  value={editingDietChart.dietChart.dinner}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, dinner: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  rows={3}
                                                />
                                              </div>
                                              <div>
                                                <Label htmlFor="edit-snacks">Snacks</Label>
                                                <Textarea
                                                  id="edit-snacks"
                                                  value={editingDietChart.dietChart.snacks}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, snacks: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  rows={3}
                                                />
                                              </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                              <div>
                                                <Label htmlFor="edit-calories">Calories</Label>
                                                <Input
                                                  id="edit-calories"
                                                  value={editingDietChart.dietChart.calories}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, calories: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  placeholder="e.g., 1800 kcal"
                                                />
                                              </div>
                                              <div>
                                                <Label htmlFor="edit-protein">Protein</Label>
                                                <Input
                                                  id="edit-protein"
                                                  value={editingDietChart.dietChart.protein}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, protein: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  placeholder="e.g., 120g"
                                                />
                                              </div>
                                              <div>
                                                <Label htmlFor="edit-carbs">Carbs</Label>
                                                <Input
                                                  id="edit-carbs"
                                                  value={editingDietChart.dietChart.carbs}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, carbs: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  placeholder="e.g., 150g"
                                                />
                                              </div>
                                              <div>
                                                <Label htmlFor="edit-fats">Fats</Label>
                                                <Input
                                                  id="edit-fats"
                                                  value={editingDietChart.dietChart.fats}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, fats: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  placeholder="e.g., 60g"
                                                />
                                              </div>
                                              <div>
                                                <Label htmlFor="edit-water">Water Intake</Label>
                                                <Input
                                                  id="edit-water"
                                                  value={editingDietChart.dietChart.waterIntake}
                                                  onChange={(e) => setEditingDietChart({
                                                    ...editingDietChart,
                                                    dietChart: { ...editingDietChart.dietChart, waterIntake: e.target.value }
                                                  })}
                                                  className="bg-gray-800 border-gray-600"
                                                  placeholder="e.g., 3 liters"
                                                />
                                              </div>
                                            </div>
                                            
                                            <Button 
                                              onClick={handleSaveDietChart} 
                                              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                                            >
                                              Save Diet Chart
                                            </Button>
                                          </div>
                                        )}
                                      </DialogContent>
                                    </Dialog>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.section>

      {/* Membership Plans */}
      <motion.section 
        className="py-16 bg-black/30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="plans"
      >
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Membership Plans
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              Choose the perfect plan to achieve your fitness goals
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Basic',
                price: '₹999',
                period: '/month',
                description: 'Perfect for beginners',
                features: ['Gym Equipment Access', 'Locker Room', 'Basic Support', 'Mobile App'],
                color: 'from-blue-500 to-cyan-500',
                popular: false
              },
              {
                name: 'Premium',
                price: '₹1,999',
                period: '/month',
                description: 'Most popular choice',
                features: ['Everything in Basic', 'Group Classes', 'Nutrition Guidance', 'Progress Tracking', 'Priority Support'],
                color: 'from-purple-500 to-pink-500',
                popular: true
              },
              {
                name: 'Elite',
                price: '₹2,999',
                period: '/month',
                description: 'Ultimate fitness experience',
                features: ['Everything in Premium', 'Personal Trainer', 'Custom Meal Plans', 'Recovery Sessions', '24/7 Access', 'VIP Support'],
                color: 'from-yellow-500 to-orange-500',
                popular: false
              }
            ].map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <Card className={`bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-purple-500/50 transition-all duration-300 h-full ${plan.popular ? 'ring-2 ring-purple-500/50' : ''}`}>
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center mb-6 mx-auto`}>
                      <Dumbbell className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                      <p className="text-gray-400 mb-4">{plan.description}</p>
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                        <span className="text-gray-400 ml-1">{plan.period}</span>
                      </div>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-300">
                          <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105`}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        className="py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="contact"
      >
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Get In Touch
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              Ready to start your fitness journey? Contact us today!
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
                  <form className="space-y-6">
                    <div>
                      <Label htmlFor="contact-name" className="text-gray-300">Your Name</Label>
                      <Input
                        id="contact-name"
                        placeholder="Enter your name"
                        className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-email" className="text-gray-300">Email Address</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="Enter your email"
                        className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-subject" className="text-gray-300">Subject</Label>
                      <Select>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          <SelectItem value="membership">Membership Inquiry</SelectItem>
                          <SelectItem value="trainer">Personal Trainer</SelectItem>
                          <SelectItem value="classes">Group Classes</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="contact-message" className="text-gray-300">Message</Label>
                      <Textarea
                        id="contact-message"
                        placeholder="Tell us how we can help you..."
                        rows={4}
                        className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Visit Us</h4>
                      <p className="text-gray-400">123 Fitness Street, Gym City, GC 12345</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Call Us</h4>
                      <p className="text-gray-400">+91 98765 43210</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Email Us</h4>
                      <p className="text-gray-400">info@elevategym.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Opening Hours</h4>
                      <p className="text-gray-400">Mon-Fri: 5AM-11PM</p>
                      <p className="text-gray-400">Sat-Sun: 6AM-10PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        className="bg-black/80 border-t border-gray-800 py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Elevate Gym
                </h3>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Transform your body and mind with our state-of-the-art facilities, expert trainers, and supportive community.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: Instagram, href: '#', color: 'from-pink-500 to-purple-500' },
                  { icon: Facebook, href: '#', color: 'from-blue-500 to-cyan-500' },
                  { icon: Youtube, href: '#', color: 'from-red-500 to-pink-500' }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-gradient-to-r ${social.color} rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5 text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['About Us', 'Services', 'Trainers', 'Classes', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Programs</h4>
              <ul className="space-y-2">
                {['Weight Loss', 'Muscle Gain', 'Strength Training', 'Cardio', 'Yoga'].map((program) => (
                  <li key={program}>
                    <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
                      {program}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Elevate Gym. All rights reserved. Built with passion for fitness.
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

export default App

