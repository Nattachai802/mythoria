"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Loader2 } from "lucide-react"; // Import Loader2
import { createCharacter } from "@/server/character";
import { generateThaiAliases } from "@/server/ai";
import { toast } from "sonner";
import { ImageUpload } from "@/components/ui/image-upload";

const characterSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.enum(["protagonist", "antagonist", "supporting", "minor"]),
  age: z.string().optional(),
  gender: z.string().optional(),
  species: z.string().optional(),
  image: z.string().optional(),
  aliases: z.array(z.string()).optional(), // Added aliases to schema
  description: z.string().optional(),
  appearance: z.string().optional(),
  personality: z.string().optional(),
  backstory: z.string().optional(),
  goals: z.string().optional(),
  motivation: z.string().optional(),
  conflict: z.string().optional(),
  strengths: z.string().optional(),
  weaknesses: z.string().optional(),
});

type CharacterFormData = z.infer<typeof characterSchema>;

interface CreateCharacterDialogProps {
  novelId: string;
}

export function CreateCharacterDialog({ novelId }: CreateCharacterDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false); // New State
  const [aliasInput, setAliasInput] = useState(""); // Added missing state

  const form = useForm<CharacterFormData>({
    resolver: zodResolver(characterSchema),
    defaultValues: {
      name: "",
      role: "supporting",
      age: "",
      gender: "",
      species: "",
      image: "",
      aliases: [],
      description: "",
      appearance: "",
      personality: "",
      backstory: "",
      goals: "",
      motivation: "",
      conflict: "",
      strengths: "",
      weaknesses: "",
    },
  });

  const onSubmit = async (data: CharacterFormData) => {
    setIsSubmitting(true);
    const result = await createCharacter({
      ...data,
      novelId,
    });

    if (result.success) {
      toast.success("สร้างตัวละครแล้ว");
      setOpen(false);
      form.reset();
    } else {
      toast.error(result.error || "Failed to create character");
    }
    setIsSubmitting(false);
  };

  const handleAutoGenerateThaiName = async () => {
    const currentName = form.getValues("name");
    if (!currentName || isGenerating) return; // Prevent double call

    setIsGenerating(true);
    try {
      const generatedAliases = await generateThaiAliases(currentName);

      if (generatedAliases && generatedAliases.length > 0) {
        const currentAliases = (form.getValues("aliases") as string[]) || [];
        // Filter out duplicates
        const toAdd = generatedAliases.filter(s => !currentAliases.includes(s));

        if (toAdd.length > 0) {
          form.setValue("aliases", [...currentAliases, ...toAdd]);
          toast.success(`Auto-added: ${toAdd.join(", ")}`);
        }
      }
    } catch (error) {
      console.error("Auto-generate failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const addAlias = () => {
    if (aliasInput.trim()) {
      const currentAliases = (form.getValues("aliases") as string[]) || [];
      if (!currentAliases.includes(aliasInput.trim())) {
        form.setValue("aliases", [...currentAliases, aliasInput.trim()]);
      }
      setAliasInput("");
    }
  };

  const removeAlias = (aliasToRemove: string) => {
    const currentAliases = (form.getValues("aliases") as string[]) || [];
    form.setValue("aliases", currentAliases.filter((a: string) => a !== aliasToRemove));
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          สร้างตัวละคร
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>สร้างตัวละครใหม่</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Tabs defaultValue="basic">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">ข้อมูลพื้นฐาน</TabsTrigger>
                <TabsTrigger value="description">คำอธิบาย</TabsTrigger>
                <TabsTrigger value="depth">เชิงลึก</TabsTrigger>
              </TabsList>

              {/* Basic Info Tab */}
              <TabsContent value="basic" className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            placeholder="ชื่อตัวละคร"
                            {...field}
                            onBlur={(e) => {
                              field.onBlur(); // call original onBlur
                              handleAutoGenerateThaiName(); // call our auto-gen
                            }}
                          />
                          {isGenerating && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Text Generation Feature */}
                <div className="space-y-2">
                  <FormLabel>ชื่ออื่น / ชื่อเล่น</FormLabel>
                  <div className="flex gap-2">
                    <Input
                      placeholder="พิมพ์ชื่ออื่นแล้วกด Enter (เช่น ชื่อเล่น, ฉายา)"
                      value={aliasInput}
                      onChange={(e) => setAliasInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addAlias();
                        }
                      }}
                    />
                  </div>

                  {/* Tags Display */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {form.watch("aliases")?.map((alias, index) => (
                      <div key={index} className="flex items-center gap-1 bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-sm">
                        <span>{alias}</span>
                        <button type="button" onClick={() => removeAlias(alias)} className="text-muted-foreground hover:text-foreground">
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    ระบบจะจับชื่อเหล่านี้ในเนื้อเรื่องเป็นตัวละครนี้
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="เลือกบทบาท" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="protagonist">ตัวเอก</SelectItem>
                          <SelectItem value="antagonist">ตัวร้าย</SelectItem>
                          <SelectItem value="supporting">ตัวรอง</SelectItem>
                          <SelectItem value="minor">ตัวประกอบ</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>อายุ</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., 25" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>เพศ</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Female" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="species"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>เผ่าพันธุ์</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Human, Elf, etc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>รูปตัวละคร</FormLabel>
                      <FormControl>
                        <ImageUpload
                          value={field.value}
                          onChange={field.onChange}
                          folder="characters"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>

              {/* Description Tab */}
              <TabsContent value="description" className="space-y-4">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>คำอธิบาย</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="อธิบายตัวละครสั้น ๆ"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="appearance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>รูปลักษณ์</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="หน้าตา รูปร่าง การแต่งกาย"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="personality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>บุคลิก</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="นิสัยใจคอ"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="backstory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ภูมิหลัง</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="เติบโตมาอย่างไร เคยผ่านอะไรมา"
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>

              {/* Character Depth Tab */}
              <TabsContent value="depth" className="space-y-4">
                <FormField
                  control={form.control}
                  name="goals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>เป้าหมาย</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="ตัวละครนี้อยากได้อะไร"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="motivation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>แรงจูงใจ</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="ทำไมถึงอยากได้"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="conflict"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ความขัดแย้งภายใน/ภายนอก</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="ต้องเจอความขัดแย้งอะไร"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="strengths"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>จุดแข็ง</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="จุดแข็ง"
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="weaknesses"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>จุดอ่อน</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="จุดอ่อน"
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                ยกเลิก
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating..." : "สร้างตัวละคร"}
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}