import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function StepUpComponent() {
  return (
    <Tabs defaultValue="today" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="today">Today</TabsTrigger>
        <TabsTrigger value="yesterday">Yesterday</TabsTrigger>
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
      <TabsContent value="today"></TabsContent>
    </Tabs>
  );
}
