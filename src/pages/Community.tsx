import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MessageSquare, ThumbsUp, Search, Plus, Star, CheckCircle, Clock, User, Heart, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Community = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDiscussion, setSelectedDiscussion] = useState<any>(null);
  const [newPostOpen, setNewPostOpen] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const discussions = [
    {
      id: 1,
      author: "Rajesh K.",
      avatar: "RK",
      title: "MacBook Pro 2015 - Battery swelling issue",
      preview: "My MacBook Pro battery seems to be swelling. Is this covered under any warranty? What are the repair costs?",
      category: "MacBook",
      replyCount: 5,
      likes: 12,
      time: "2 hours ago",
      fullContent: "My MacBook Pro 2015 battery has started swelling noticeably. The trackpad is getting harder to click and the bottom case is slightly bulging. I'm concerned about safety and need to know:\n\n1. Is this covered under any Apple warranty or recall?\n2. What are the repair costs at Mac Computer Service?\n3. How long does the repair take?\n4. Is it safe to use in the meantime?\n\nAny advice would be greatly appreciated!",
      replies: [
        {
          id: 1,
          author: "Mac Computer Service",
          avatar: "MCS",
          content: "Hi Rajesh! Battery swelling is a serious safety concern. Please stop using your MacBook immediately and bring it to our service center. We offer battery replacement for MacBook Pro 2015 at competitive rates. The repair typically takes 1-2 business days. We also provide a 6-month warranty on all battery replacements. Please call us at +977 9841398813 to schedule an appointment.",
          time: "1 hour ago",
          isOfficial: true
        },
        {
          id: 2,
          author: "Suresh M.",
          avatar: "SM",
          content: "I had the same issue with my 2015 MacBook Pro last month. Mac Computer Service fixed it in just one day! The battery replacement cost was very reasonable and they even cleaned the inside of my laptop. Highly recommend their service.",
          time: "1 hour ago",
          isOfficial: false
        }
      ]
    },
    {
      id: 2,
      author: "Sujata M.",
      avatar: "SM",
      title: "Selling: iPhone 13 Pro Max 256GB - Excellent condition",
      preview: "iPhone 13 Pro Max, 256GB, Graphite. Battery health 92%. All accessories included. Price: Call for price negotiable.",
      category: "Marketplace",
      replyCount: 8,
      likes: 6,
      time: "5 hours ago",
      fullContent: "Selling my iPhone 13 Pro Max 256GB in Graphite color. The phone is in excellent condition with only minor wear on the edges.\n\nSpecifications:\n- 256GB storage\n- Battery health: 92%\n- iOS 17.2 (latest)\n- All original accessories included\n- Original box and documentation\n- Screen protector applied since day 1\n- No scratches on screen or camera\n\nPrice: Call for price (negotiable)\n\nReason for selling: Upgrading to iPhone 15 Pro Max\n\nMeet in public places only. Cash or bank transfer accepted.",
      replies: [
        {
          id: 1,
          author: "Amit P.",
          avatar: "AP",
          content: "Interested! Can you share more photos? What's the battery cycle count?",
          time: "4 hours ago",
          isOfficial: false
        },
        {
          id: 2,
          author: "Priya S.",
          avatar: "PS",
          content: "Is the phone still available? I'm looking for a good condition iPhone 13 Pro Max.",
          time: "3 hours ago",
          isOfficial: false
        }
      ]
    },
    {
      id: 3,
      author: "Amit P.",
      avatar: "AP",
      title: "Water damage recovery success story",
      preview: "Just wanted to share - dropped my iPhone 14 in water last week. Mac Computer Service recovered all my data! Highly recommend their service.",
      category: "Reviews",
      replyCount: 15,
      likes: 34,
      time: "1 day ago",
      fullContent: "I had a nightmare scenario last week - dropped my iPhone 14 in a swimming pool while on vacation. The phone immediately shut down and wouldn't turn on. I was devastated thinking I'd lost all my photos, contacts, and important documents.\n\nI rushed to Mac Computer Service the next day, and they were incredibly professional and reassuring. They explained the water damage recovery process and gave me realistic expectations.\n\nAmazingly, they were able to:\n- Recover 100% of my data\n- Fix the water damage\n- Replace the damaged components\n- Get my phone working like new\n\nThe entire process took 3 days, and the cost was very reasonable considering the complexity. The team kept me updated throughout the process.\n\nI can't recommend Mac Computer Service enough! They saved my digital life!",
      replies: [
        {
          id: 1,
          author: "Mac Computer Service",
          avatar: "MCS",
          content: "Thank you for sharing your experience, Amit! We're thrilled that we could help recover your data and get your iPhone working again. Water damage can be tricky, but our experienced technicians have the tools and expertise to handle even the most challenging cases. We're glad you're happy with our service!",
          time: "20 hours ago",
          isOfficial: true
        },
        {
          id: 2,
          author: "Bikram T.",
          avatar: "BT",
          content: "That's amazing! I had a similar experience with my iPad last year. Mac Computer Service is definitely the best in Kathmandu for data recovery.",
          time: "18 hours ago",
          isOfficial: false
        },
        {
          id: 3,
          author: "Nisha R.",
          avatar: "NR",
          content: "How much did the water damage repair cost? Just curious in case I ever need it.",
          time: "15 hours ago",
          isOfficial: false
        }
      ]
    },
    {
      id: 4,
      author: "Priya S.",
      avatar: "PS",
      title: "Looking for: iPad Pro 11\" 2021 or newer",
      preview: "Need an iPad Pro for design work. Looking for 256GB or 512GB. Must be in good condition with valid warranty.",
      category: "Marketplace",
      replyCount: 3,
      likes: 4,
      time: "1 day ago",
      fullContent: "I'm looking to buy an iPad Pro 11\" (2021 or newer) for my graphic design work. Requirements:\n\n- iPad Pro 11\" (3rd generation or newer)\n- 256GB or 512GB storage\n- Good condition (minimal scratches)\n- Valid warranty preferred\n- Original accessories included\n- Budget: Call for price\n\nI'm a professional designer and need a reliable device for Adobe Creative Suite, Procreate, and other design apps.\n\nPlease share photos and device details if you have one for sale. I can meet in Kathmandu area.",
      replies: [
        {
          id: 1,
          author: "Mac Computer Service",
          avatar: "MCS",
          content: "Hi Priya! We have several iPad Pro 11\" models in stock, including 2021 and 2022 models. All our devices come with warranty and are thoroughly tested. Please visit our shop or call us at +977 9841398813 to discuss your requirements and see our current inventory.",
          time: "22 hours ago",
          isOfficial: true
        }
      ]
    },
    {
      id: 5,
      author: "Bikram T.",
      avatar: "BT",
      title: "MacBook Air M1 screen flickering - anyone else?",
      preview: "My M1 MacBook Air screen started flickering after the latest macOS update. Has anyone experienced this? Looking for solutions.",
      category: "MacBook",
      replyCount: 12,
      likes: 18,
      time: "2 days ago",
      fullContent: "My MacBook Air M1 (2020) started experiencing screen flickering after updating to macOS Sonoma 14.2. The flickering happens randomly, especially when:\n\n- Opening applications\n- Switching between windows\n- Watching videos\n- Using external displays\n\nI've tried:\n- Restarting the MacBook\n- Resetting NVRAM\n- Safe mode boot\n- External display (works fine)\n\nHas anyone else experienced this issue? Is it a software bug or hardware problem? Should I take it to Mac Computer Service for diagnosis?",
      replies: [
        {
          id: 1,
          author: "Mac Computer Service",
          avatar: "MCS",
          content: "Hi Bikram! This is a known issue with some M1 MacBook Air models after certain macOS updates. It's usually a software-related display driver issue. We can help diagnose and fix this. Please bring your MacBook to our service center for a free diagnostic. We'll check if it's a software issue that can be resolved or if there's a hardware component that needs attention.",
          time: "1 day ago",
          isOfficial: true
        },
        {
          id: 2,
          author: "Rajesh K.",
          avatar: "RK",
          content: "I had the same issue! Mac Computer Service fixed it by updating the display drivers and doing a clean macOS install. Took about 2 hours and cost was very reasonable.",
          time: "20 hours ago",
          isOfficial: false
        }
      ]
    },
    {
      id: 6,
      author: "Nisha R.",
      avatar: "NR",
      title: "Selling: Apple Watch Series 7 GPS 45mm",
      preview: "Barely used Apple Watch Series 7, Midnight color. Comes with original box and extra bands. Call for price.",
      category: "Marketplace",
      replyCount: 6,
      likes: 9,
      time: "3 days ago",
      fullContent: "Selling my Apple Watch Series 7 GPS 45mm in Midnight color. The watch is in excellent condition with minimal wear.\n\nDetails:\n- 45mm GPS model\n- Midnight color\n- Battery health: 95%\n- watchOS 10.2 (latest)\n- Original box and documentation\n- Original sport band (Midnight)\n- Extra Milanese loop band (Space Black)\n- Screen protector applied\n- No scratches or dents\n\nPrice: Call for price\n\nReason for selling: Upgrading to Apple Watch Series 9\n\nMeet in Kathmandu area. Cash preferred.",
      replies: [
        {
          id: 1,
          author: "Sujata M.",
          avatar: "SM",
          content: "Interested! Is the watch still available? Can you share more photos?",
          time: "2 days ago",
          isOfficial: false
        }
      ]
    },
    {
      id: 7,
      author: "Chase McKinney",
      avatar: "CM",
      title: "Best Apple repair service in Nepal - Mac Computer Service review",
      preview: "After trying several repair shops in Kathmandu, I can confidently say Mac Computer Service is the best. Professional, reliable, and reasonably priced.",
      category: "Reviews",
      replyCount: 8,
      likes: 25,
      time: "4 days ago",
      fullContent: "I've been living in Nepal for 2 years now and have had to get my Apple devices repaired multiple times. I've tried several repair shops around Kathmandu, but Mac Computer Service stands out as the absolute best.\n\nWhat makes them exceptional:\n\n1. **Professional Service**: The staff is knowledgeable, courteous, and honest about repair costs and timelines.\n\n2. **Quality Work**: Every repair I've had done has been perfect. No shortcuts, no cheap parts - they use genuine or high-quality compatible parts.\n\n3. **Fair Pricing**: Their prices are very reasonable compared to other shops. No hidden fees or surprise charges.\n\n4. **Fast Turnaround**: Most repairs are completed within 1-2 days, even complex ones.\n\n5. **Warranty**: They stand behind their work with proper warranties on all repairs.\n\n6. **Data Recovery**: When my MacBook had a logic board failure, they recovered all my data before repairing the hardware.\n\nI've had them repair:\n- iPhone screen replacement\n- MacBook battery replacement\n- iPad charging port repair\n- Data recovery from failed hard drive\n\nEvery single experience has been excellent. I recommend them to all my friends and colleagues. If you need Apple device repair in Nepal, look no further than Mac Computer Service!",
      replies: [
        {
          id: 1,
          author: "Mac Computer Service",
          avatar: "MCS",
          content: "Thank you so much for this detailed review, Chase! We're honored to have earned your trust and business. Your feedback means the world to us and helps other customers make informed decisions. We look forward to continuing to serve you and your friends!",
          time: "3 days ago",
          isOfficial: true
        },
        {
          id: 2,
          author: "Amit P.",
          avatar: "AP",
          content: "Completely agree! I've been going to Mac Computer Service for 3 years now. They're the only repair shop I trust with my Apple devices.",
          time: "2 days ago",
          isOfficial: false
        }
      ]
    },
    {
      id: 8,
      author: "Suresh M.",
      avatar: "SM",
      title: "iPhone 12 Pro camera not focusing - repair experience",
      preview: "My iPhone 12 Pro camera stopped focusing properly. Took it to Mac Computer Service and they fixed it perfectly. Sharing my experience.",
      category: "iPhone",
      replyCount: 4,
      likes: 7,
      time: "5 days ago",
      fullContent: "My iPhone 12 Pro camera suddenly stopped focusing properly. Photos were blurry and the camera app was laggy. I was worried it might be a major issue.\n\nI took it to Mac Computer Service and they diagnosed the problem quickly:\n- Camera module was loose due to a previous drop\n- Some internal connections were damaged\n- Camera software needed recalibration\n\nThey fixed it in just one day and the camera is now working perfectly. The repair cost was very reasonable, and they even cleaned my phone inside and out.\n\nGreat service, honest pricing, and fast turnaround. Highly recommend!",
      replies: [
        {
          id: 1,
          author: "Mac Computer Service",
          avatar: "MCS",
          content: "Thank you for sharing your experience, Suresh! Camera issues can be tricky to diagnose, but our technicians have the expertise to identify and fix the root cause. We're glad your iPhone 12 Pro is working perfectly again!",
          time: "4 days ago",
          isOfficial: true
        }
      ]
    }
  ];

  const categories = ["All", "iPhone", "MacBook", "iPad", "Marketplace", "Reviews", "Help"];

  const filteredDiscussions = discussions.filter((discussion) => {
    const matchesCategory =
      selectedCategory === "All" || discussion.category === selectedCategory;
    const matchesSearch =
      discussion.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      discussion.preview.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleNewPost = () => {
    if (!newPostTitle || !newPostContent || !newPostCategory) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Post created successfully!");
    setNewPostOpen(false);
    setNewPostTitle("");
    setNewPostContent("");
    setNewPostCategory("");
  };

  const handleLike = (discussionId: number) => {
    toast.success("Liked!");
  };

  const handleReply = (discussionId: number) => {
    toast.success("Reply feature coming soon!");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#2c5282] to-[#1e3a5f] py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-repair-lab.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/90 via-[#2c5282]/80 to-[#1e3a5f]/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold mb-6 text-[#f5e6d3] text-center"
            >
              Community
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-[#f5e6d3]/90 mb-8 text-center max-w-3xl mx-auto leading-relaxed"
            >
              Connect with other Apple device users in Nepal. Buy, sell, ask questions, and share experiences.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto"
            >
              <div className="relative flex-1">
                <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search discussions..."
                  className="pl-12 h-12 bg-white/95 backdrop-blur-sm border-0 shadow-lg focus:shadow-xl transition-all duration-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Dialog open={newPostOpen} onOpenChange={setNewPostOpen}>
                <DialogTrigger asChild>
                  <Button className="h-12 px-8 bg-[#f5e6d3] hover:bg-white text-[#1e3a5f] hover:text-[#1e3a5f] border-2 border-[#f5e6d3] hover:border-white transition-all duration-300 shadow-lg font-semibold">
                    <Plus className="h-5 w-5 mr-2" />
                New Post
              </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Post</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Title</label>
                      <Input
                        placeholder="Enter post title..."
                        value={newPostTitle}
                        onChange={(e) => setNewPostTitle(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Category</label>
                      <Select value={newPostCategory} onValueChange={setNewPostCategory}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.filter(cat => cat !== "All").map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Content</label>
                      <Textarea
                        placeholder="Write your post content..."
                        className="min-h-[200px]"
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setNewPostOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleNewPost}>
                        Create Post
              </Button>
            </div>
          </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 flex-1">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Categories */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-3 mb-12 justify-center"
            >
              {categories.map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                      selectedCategory === category 
                        ? "bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white shadow-lg" 
                        : "bg-white border-2 border-[#1e3a5f]/20 text-[#1e3a5f] hover:bg-[#1e3a5f]/10 hover:border-[#1e3a5f]/40"
                    }`}
                >
                  {category}
                </Button>
                </motion.div>
              ))}
            </motion.div>

            {/* Discussions List */}
            <div className="space-y-6">
              {filteredDiscussions.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="bg-white shadow-lg border-0">
                  <CardContent className="p-12 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f]/10 to-[#2c5282]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="h-8 w-8 text-[#1e3a5f]" />
                      </div>
                      <p className="text-gray-600 text-lg">No discussions found matching your criteria.</p>
                  </CardContent>
                </Card>
                </motion.div>
              ) : (
                filteredDiscussions.map((discussion, index) => (
                  <motion.div
                    key={discussion.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden group">
                      <CardHeader className="pb-4">
                      <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start space-x-4 flex-1">
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Avatar className="w-12 h-12 ring-2 ring-[#1e3a5f]/20 group-hover:ring-[#1e3a5f]/40 transition-all duration-300">
                                <AvatarFallback className="bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] text-[#f5e6d3] font-semibold">
                                  {discussion.avatar}
                                </AvatarFallback>
                              </Avatar>
                            </motion.div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-3">
                                <span className="font-semibold text-[#1e3a5f]">{discussion.author}</span>
                                {discussion.author === "Mac Computer Service" && (
                                  <Badge className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white text-xs px-2 py-1">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Official
                                  </Badge>
                                )}
                                <span className="text-sm text-gray-400">•</span>
                                <span className="text-sm text-gray-500">{discussion.time}</span>
                              </div>
                              <CardTitle 
                                className="text-xl mb-3 cursor-pointer hover:text-[#1e3a5f] transition-colors duration-300 group-hover:text-[#2c5282]" 
                                onClick={() => setSelectedDiscussion(discussion)}
                              >
                                {discussion.title}
                              </CardTitle>
                              <p className="text-gray-600 line-clamp-2 leading-relaxed">
                                {discussion.preview}
                              </p>
                            </div>
                          </div>
                          <Badge className="bg-gradient-to-r from-[#1e3a5f]/10 to-[#2c5282]/10 text-[#1e3a5f] border border-[#1e3a5f]/20">
                            {discussion.category}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center space-x-8 text-sm">
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-2 text-gray-500 hover:text-[#1e3a5f] transition-colors duration-300 group"
                            onClick={() => setSelectedDiscussion(discussion)}
                          >
                            <MessageSquare className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                            <span className="font-medium">{discussion.replyCount} replies</span>
                          </motion.button>
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors duration-300 group"
                            onClick={() => handleLike(discussion.id)}
                          >
                            <Heart className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                            <span className="font-medium">{discussion.likes} likes</span>
                          </motion.button>
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-2 text-gray-500 hover:text-[#1e3a5f] transition-colors duration-300 group"
                            onClick={() => handleReply(discussion.id)}
                          >
                            <TrendingUp className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                            <span className="font-medium">Reply</span>
                          </motion.button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>

            {/* Discussion Detail Modal */}
            {selectedDiscussion && (
              <Dialog open={!!selectedDiscussion} onOpenChange={() => setSelectedDiscussion(null)}>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      {selectedDiscussion.title}
                      {selectedDiscussion.author === "Mac Computer Service" && (
                        <Badge variant="default" className="text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Official
                        </Badge>
                      )}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Original Post */}
                    <div className="border-b pb-4">
                      <div className="flex items-start space-x-3 mb-4">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {selectedDiscussion.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{selectedDiscussion.author}</span>
                            {selectedDiscussion.author === "Mac Computer Service" && (
                              <Badge variant="default" className="text-xs">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Official
                              </Badge>
                            )}
                            <span className="text-sm text-muted-foreground">•</span>
                            <span className="text-sm text-muted-foreground">{selectedDiscussion.time}</span>
                          </div>
                          <div className="whitespace-pre-wrap text-sm">
                            {selectedDiscussion.fullContent}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Replies */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Replies ({selectedDiscussion.replies.length})</h3>
                      {selectedDiscussion.replies.map((reply: any) => (
                        <div key={reply.id} className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
                          <Avatar>
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {reply.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-medium">{reply.author}</span>
                              {reply.isOfficial && (
                                <Badge variant="default" className="text-xs">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Official
                                </Badge>
                              )}
                              <span className="text-sm text-muted-foreground">•</span>
                              <span className="text-sm text-muted-foreground">{reply.time}</span>
                            </div>
                            <div className="text-sm whitespace-pre-wrap">
                              {reply.content}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Reply Form */}
                    <div className="border-t pt-4">
                      <h3 className="font-semibold mb-3">Add a Reply</h3>
                      <div className="space-y-3">
                        <Textarea
                          placeholder="Write your reply..."
                          className="min-h-[100px]"
                        />
                        <div className="flex justify-end">
                          <Button onClick={() => toast.success("Reply posted!")}>
                            Post Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                      </div>
                </DialogContent>
              </Dialog>
              )}

            {/* Community Guidelines */}
            <Card className="mt-12 bg-muted/50 border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Community Guidelines</CardTitle>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Be respectful and courteous to all members</p>
                <p>• No spam or excessive self-promotion</p>
                <p>• When buying/selling, meet in safe public locations</p>
                <p>• Verify device condition and authenticity before purchase</p>
                <p>• Report suspicious activity to moderators</p>
              </CardContent>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Professional Help?</h2>
          <p className="text-lg mb-6 opacity-90">
            Our expert technicians are ready to assist with any Apple device issue
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="/book">Book Repair</a>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <a href="/shop">Shop Devices</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Community;