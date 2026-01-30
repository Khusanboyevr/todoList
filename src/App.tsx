import { useState, useEffect } from 'react'
import { Plus, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('theme')
        return saved === 'dark'
    })
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
        } else {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    }, [isDarkMode])

    return (
        <div className="min-h-screen bg-background text-foreground p-4 md:p-8 flex flex-col items-center">
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme={isDarkMode ? 'dark' : 'light'}
            />

            <div className="w-full max-w-2xl flex justify-end mb-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsDarkMode(!isDarkMode)}
                >
                    {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
            </div>

            <Card className="w-full max-w-2xl shadow-lg border-2">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
                    <div>
                        <CardTitle className="text-3xl font-bold">Vazifalar</CardTitle>
                        <CardDescription>
                            Kundalik rejalaringizni boshqaring
                        </CardDescription>
                    </div>
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button size="lg" className="rounded-full h-12 px-6">
                                <Plus className="mr-2 h-5 w-5" /> Vazifa qo'shish
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Yangi vazifa</DialogTitle>
                                <DialogDescription>
                                    Nima qilmoqchisiz? Matnni kiriting va saqlash tugmasini bosing.
                                </DialogDescription>
                            </DialogHeader>
                            <TodoForm onSuccess={() => setIsDialogOpen(false)} />
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    <TodoList />
                </CardContent>
            </Card>
        </div>
    )
}

export default App
