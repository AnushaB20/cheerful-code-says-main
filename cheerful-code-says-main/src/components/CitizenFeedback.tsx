import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { IndianRupee, MessageSquare, Send, Eye } from "lucide-react";
import { budgetService } from "@/services/budgetService";
import type { DatabaseCitizenFeedback } from "@/services/budgetService";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  state: z.string().min(1, { message: "Please select your state." }),
  budgetType: z.enum(["central", "state"], { message: "Please select a budget type." }),
  stateId: z.string().optional(),
  year: z.coerce.number().int().min(2020).max(2024),
  category: z.string().optional(),
  comment: z.string().min(10, { message: "Comment must be at least 10 characters." }),
});

const feedbackCategories = [
  "Education", 
  "Healthcare", 
  "Infrastructure",
  "Agriculture",
  "Defense",
  "Welfare Schemes",
  "Taxation",
  "Overall Budget"
];

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", 
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", 
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", 
  "Uttarakhand", "West Bengal"
];

const CitizenFeedback = () => {
  const [feedbackList, setFeedbackList] = useState<DatabaseCitizenFeedback[]>([]);
  const [budgetType, setBudgetType] = useState<"central" | "state">("central");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      state: "",
      budgetType: "central",
      year: 2023,
      comment: "",
    },
  });

  useEffect(() => {
    const fetchFeedback = async () => {
      setLoading(true);
      try {
        const feedback = await budgetService.getCitizenFeedback();
        setFeedbackList(feedback);
      } catch (error) {
        console.error('Error fetching feedback:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    try {
      const newFeedback = {
        name: values.name,
        email: values.email,
        state: values.state,
        budget_type: values.budgetType as 'central' | 'state',
        state_id: values.stateId,
        year: values.year,
        category: values.category,
        comment: values.comment,
        sentiment: "neutral" as const,
      };
      
      const submittedFeedback = await budgetService.submitCitizenFeedback(newFeedback);
      setFeedbackList([submittedFeedback, ...feedbackList]);
      
      toast({
        title: "Feedback submitted",
        description: "Thank you for your input on the government budget.",
      });
      
      form.reset({
        name: "",
        email: "",
        state: values.state,
        budgetType: values.budgetType,
        stateId: values.stateId,
        year: values.year,
        category: "",
        comment: "",
      });
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-indigo-950 flex items-center gap-2">
        <MessageSquare className="h-6 w-6" /> Citizen Feedback & Opinions
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Submit Your Feedback</CardTitle>
              <CardDescription>Share your opinion on India's government budget</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your.email@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your State</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select state" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {indianStates.map((state) => (
                                <SelectItem key={state} value={state}>
                                  {state}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="budgetType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Budget Type</FormLabel>
                          <Select
                            onValueChange={(value: "central" | "state") => {
                              field.onChange(value);
                              setBudgetType(value);
                            }}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select budget type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="central">Central Budget</SelectItem>
                              <SelectItem value="state">State Budget</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  {budgetType === "state" && (
                    <FormField
                      control={form.control}
                      name="stateId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State Budget</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select state budget" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {indianStates.map((state) => (
                                <SelectItem key={state} value={state}>
                                  {state}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="year"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Budget Year</FormLabel>
                          <Select
                            onValueChange={(value) => field.onChange(parseInt(value))}
                            defaultValue={field.value.toString()}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select year" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="2020">2020-2021</SelectItem>
                              <SelectItem value="2021">2021-2022</SelectItem>
                              <SelectItem value="2022">2022-2023</SelectItem>
                              <SelectItem value="2023">2023-2024</SelectItem>
                              <SelectItem value="2024">2024-2025</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {feedbackCategories.map((category) => (
                                <SelectItem key={category} value={category}>
                                  {category}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Opinion</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Share your thoughts on the government budget..." 
                            className="min-h-[100px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button type="submit" className="w-full" disabled={submitting}>
                    <Send className="mr-2 h-4 w-4" /> 
                    {submitting ? "Submitting..." : "Submit Feedback"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-2">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Public Opinions</CardTitle>
              <CardDescription>Citizen feedback on government budgets</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center items-center h-32">
                  <div>Loading feedback...</div>
                </div>
              ) : (
                <div className="rounded-md border overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Citizen</TableHead>
                        <TableHead>Budget</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Comment</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {feedbackList.map((feedback) => (
                        <TableRow key={feedback.id}>
                          <TableCell className="font-medium">{feedback.name}</TableCell>
                          <TableCell>
                            {feedback.budget_type === "central" ? "Central" : feedback.state_id} ({feedback.year})
                          </TableCell>
                          <TableCell>{feedback.category || "General"}</TableCell>
                          <TableCell className="max-w-xs">
                            <div className="truncate">{feedback.comment}</div>
                          </TableCell>
                          <TableCell className="text-xs">
                            {new Date(feedback.created_at).toLocaleDateString("en-IN")}
                          </TableCell>
                          <TableCell>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm" className="flex items-center gap-1">
                                  <Eye className="h-3 w-3" />
                                  View
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Full Feedback from {feedback.name}</DialogTitle>
                                  <DialogDescription>
                                    {feedback.budget_type === "central" ? "Central Budget" : `${feedback.state_id} Budget`} {feedback.year} - {feedback.category || "General"}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="mt-4">
                                  <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                                      {feedback.comment}
                                    </p>
                                  </div>
                                  <div className="mt-4 text-xs text-gray-500">
                                    Submitted on {new Date(feedback.created_at).toLocaleDateString("en-IN", {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    })}
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">
                Showing {Math.min(50, feedbackList.length)} recent citizen opinions
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CitizenFeedback;
