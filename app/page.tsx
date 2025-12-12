import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"

export default function Home() {
  return (
    <div className="p-6">
      <div className="flex flex-col gap-y-6">
        <Input placeholder="I am an input" />
        <Progress value={50} className="w-[200px]" />
        <div className="flex flex-col gap-y-4">
          <Button variant="elevated" className="w-[200px]">
            I am a button
          </Button>
        </div>
        <Textarea placeholder="I am a textarea" className="w-[300px] h-24" />
      </div>
    </div>
  )
}
