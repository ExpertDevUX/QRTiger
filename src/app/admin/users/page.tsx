
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  PlusCircle,
  MoreHorizontal,
  UserPlus,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';


type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  status: 'active' | 'inactive' | 'banned';
  createdAt: string;
};

const defaultUsers: User[] = [
    { id: '1', name: 'Admin User', email: 'admin@powerhouse.com', avatar: `https://picsum.photos/seed/user1/40/40`, status: 'active', createdAt: new Date().toISOString() },
    { id: '2', name: 'Jane Doe', email: 'jane.d@example.com', avatar: `https://picsum.photos/seed/user2/40/40`, status: 'active', createdAt: new Date().toISOString() },
    { id: '3', name: 'John Smith', email: 'john.s@example.com', avatar: `https://picsum.photos/seed/user3/40/40`, status: 'inactive', createdAt: new Date().toISOString() },
    { id: '4', name: 'Test User', email: 'test@example.com', avatar: `https://picsum.photos/seed/user4/40/40`, status: 'banned', createdAt: new Date().toISOString() },
];


export default function UsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      localStorage.setItem('users', JSON.stringify(defaultUsers));
      setUsers(defaultUsers);
    }
    setIsMounted(true);
  }, []);
  
  useEffect(() => {
      if (!isMounted) return;
      localStorage.setItem('users', JSON.stringify(users));
  }, [users, isMounted]);

  const handleCreateOrUpdateUser = (formData: FormData) => {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const status = formData.get('status') as User['status'];
    
    if (!name || !email || !status) {
        toast({ title: 'Error', description: 'Please fill all fields.', variant: 'destructive'});
        return;
    }

    if (editingUser) { // Update existing user
        const updatedUsers = users.map(u => u.id === editingUser.id ? { ...u, name, email, status } : u);
        setUsers(updatedUsers);
        toast({ title: "User Updated", description: `${name}'s details have been updated.` });
    } else { // Create new user
        const newUser: User = {
            id: crypto.randomUUID(),
            name,
            email,
            status,
            avatar: `https://picsum.photos/seed/${crypto.randomUUID()}/40/40`,
            createdAt: new Date().toISOString()
        }
        setUsers([newUser, ...users]);
        toast({ title: "User Created", description: `Account for ${name} has been created.` });
    }
    
    setEditingUser(null);
    setIsFormOpen(false);
  }
  
  const handleOpenForm = (user: User | null = null) => {
      setEditingUser(user);
      setIsFormOpen(true);
  }

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
    toast({ title: "User Deleted", variant: 'destructive'});
  }
  
  const handleStatusChange = (userId: string, newStatus: User['status']) => {
      setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u));
      toast({ title: "Status Updated", description: `User status has been changed to ${newStatus}.`});
  }

  const getStatusBadgeVariant = (status: User['status']) => {
    switch (status) {
        case 'active': return 'default';
        case 'inactive': return 'secondary';
        case 'banned': return 'destructive';
    }
  }
  
  if (!isMounted) return null; // Or a loading skeleton

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            User Management
          </h1>
          <p className="text-muted-foreground">
            Manage all user accounts in your system.
          </p>
        </div>
        <Button onClick={() => handleOpenForm()}>
          <PlusCircle className="mr-2" />
          Create User
        </Button>
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogContent>
            <DialogHeader>
                <DialogTitle>{editingUser ? 'Edit User' : 'Create New User'}</DialogTitle>
                <DialogDescription>
                    {editingUser ? 'Update the details for this user.' : 'Fill in the details to create a new user account.'}
                </DialogDescription>
            </DialogHeader>
             <form action={handleCreateOrUpdateUser} id="user-form" className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" defaultValue={editingUser?.name} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" defaultValue={editingUser?.email} required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select name="status" defaultValue={editingUser?.status || 'active'}>
                        <SelectTrigger id="status">
                            <SelectValue placeholder="Select a status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="banned">Banned</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </form>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit" form="user-form">
                    {editingUser ? 'Save Changes' : 'Create User'}
                </Button>
            </DialogFooter>
          </DialogContent>
      </Dialog>


      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>
            A list of all user accounts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No users found.
                    </TableCell>
                </TableRow>
              ) : users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-semibold">{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                    </div>
                  </TableCell>
                  <TableCell>
                      <Badge variant={getStatusBadgeVariant(user.status)}>
                        {user.status}
                      </Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleOpenForm(user)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {user.status !== 'active' && (
                            <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'active')}>
                                Activate
                            </DropdownMenuItem>
                        )}
                        {user.status === 'active' && (
                            <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'inactive')}>
                                Deactivate
                            </DropdownMenuItem>
                        )}
                        {user.status !== 'banned' && (
                             <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'banned')}>
                                Ban
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />

                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                                    Delete
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the user account.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteUser(user.id)} className="bg-destructive hover:bg-destructive/90">
                                    Yes, delete user
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>

                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
