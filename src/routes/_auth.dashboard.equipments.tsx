import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import ListViewer from "@/components/ListViewer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Plus } from "lucide-react";

export const Route = createFileRoute("/_auth/dashboard/equipments")({
  component: SafetyEquipmentTypePage,
});

// Schéma de validation pour les types d'équipements de sécurité
const safetyEquipmentTypeSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Le nom est requis"),
  model: z.enum(["VEHICLE", "OBSTACLE"] as const),
  lengths: z
    .array(z.object({ length: z.string().min(1, "Longueur requise") }))
    .min(1, "Au moins une longueur est requise"),
});

type SafetyEquipmentTypeFormData = z.infer<typeof safetyEquipmentTypeSchema>;

interface SafetyEquipmentTypeLength {
  id: string;
  safetyEquipmentTypeId: string;
  length: number;
  createdAt: string;
}

interface SafetyEquipmentType {
  id: string;
  name: string;
  model: "VEHICLE" | "OBSTACLE";
  createdAt: string;
  lengths: SafetyEquipmentTypeLength[];
}

const createLengthSchema = z.object({
  length: z.number().positive("La longueur doit être positive"),
});

function SafetyEquipmentTypePage() {
  const queryClient = useQueryClient();

  // État local
  const [mode, setMode] = useState<"create" | "edit" | null>(null);
  const [selectedEquipmentType, setSelectedEquipmentType] =
    useState<SafetyEquipmentType | null>(null);

  const getEquipmentTypeQuery = useQuery({
    queryKey: ["safetyEquipmentType"],
    queryFn: async () => {
      return [
        {
          id: "1",
          name: "Cône de signalisation",
          model: "OBSTACLE" as const,
          createdAt: "2026-01-14T21:58:19.106Z",
          lengths: [
            { id: "l1", safetyEquipmentTypeId: "1", length: 0.5, createdAt: "2026-01-14T21:58:19.106Z" },
            { id: "l2", safetyEquipmentTypeId: "1", length: 0.75, createdAt: "2026-01-14T21:58:19.106Z" },
            { id: "l3", safetyEquipmentTypeId: "1", length: 1.0, createdAt: "2026-01-14T21:58:19.106Z" },
          ],
        },
        {
          id: "2",
          name: "Barrière de sécurité",
          model: "OBSTACLE" as const,
          createdAt: "2026-01-14T21:58:19.106Z",
          lengths: [
            { id: "l4", safetyEquipmentTypeId: "2", length: 2.0, createdAt: "2026-01-14T21:58:19.106Z" },
            { id: "l5", safetyEquipmentTypeId: "2", length: 3.0, createdAt: "2026-01-14T21:58:19.106Z" },
            { id: "l6", safetyEquipmentTypeId: "2", length: 4.0, createdAt: "2026-01-14T21:58:19.106Z" },
          ],
        },
        {
          id: "3",
          name: "Véhicule de patrouille",
          model: "VEHICLE" as const,
          createdAt: "2026-01-14T21:58:19.106Z",
          lengths: [
            { id: "l7", safetyEquipmentTypeId: "3", length: 4.5, createdAt: "2026-01-14T21:58:19.106Z" },
            { id: "l8", safetyEquipmentTypeId: "3", length: 5.2, createdAt: "2026-01-14T21:58:19.106Z" },
          ],
        },
      ] as SafetyEquipmentType[];
    },
  });

  // ======================================
  // MUTATIONS - Equipment Types
  // ======================================
  const createEquipmentTypeMutation = useMutation({
    mutationFn: async (data: SafetyEquipmentTypeFormData) => {
      const lengths = data.lengths.map((l) => ({ length: parseFloat(l.length) }));
      return {
        id: Date.now().toString(),
        name: data.name,
        model: data.model,
        createdAt: new Date().toISOString(),
        lengths: lengths.map((l, idx) => ({
          id: `l${idx}`,
          safetyEquipmentTypeId: Date.now().toString(),
          length: l.length,
          createdAt: new Date().toISOString(),
        })),
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["safetyEquipmentType"] });
    },
  });

  const updateEquipmentTypeMutation = useMutation({
    mutationFn: async (data: SafetyEquipmentTypeFormData) => {
      // PATCH /v2/safety-equipment-types/{id}
      // Body: { name: string }
      return {
        id: selectedEquipmentType!.id,
        name: data.name,
        model: selectedEquipmentType!.model,
        createdAt: selectedEquipmentType!.createdAt,
        lengths: selectedEquipmentType!.lengths,
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["safetyEquipmentType"] });
    },
  });

  const deleteEquipmentTypeMutation = useMutation({
    mutationFn: async (id: string) => {
      // DELETE /v2/safety-equipment-types/{id}
      // Retourne 204 No Content
      return { success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["safetyEquipmentType"] });
    },
  });

  // ======================================
  // MUTATIONS - Lengths
  // ======================================
  const createLengthMutation = useMutation({
    mutationFn: async ({
      safetyEquipmentTypeId,
      length,
    }: {
      safetyEquipmentTypeId: string;
      length: number;
    }) => {
      // POST /v2/safety-equipment-types/{safetyEquipmentTypeId}/lengths
      // Body: { length: number }
      return {
        id: Date.now().toString(),
        safetyEquipmentTypeId,
        length,
        createdAt: new Date().toISOString(),
      } as SafetyEquipmentTypeLength;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["safetyEquipmentType"] });
    },
  });

  const updateLengthMutation = useMutation({
    mutationFn: async ({
      lengthId,
      length,
    }: {
      lengthId: string;
      length: number;
    }) => {
      // PATCH /v2/safety-equipment-types/{id}/lengths/{lengthId}
      // Body: { length: number }
      return {
        length,
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["safetyEquipmentType"] });
    },
  });

  const deleteLengthMutation = useMutation({
    mutationFn: async ({
      safetyEquipmentTypeId,
      id,
    }: {
      safetyEquipmentTypeId: string;
      id: string;
    }) => {
      // DELETE /v2/safety-equipment-types/{safetyEquipmentTypeId}/lengths/{id}
      // Retourne 204 No Content
      return { success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["safetyEquipmentType"] });
    },
  });

  // ======================================
  // FORM
  // ======================================
  const form = useForm<SafetyEquipmentTypeFormData>({
    resolver: zodResolver(safetyEquipmentTypeSchema),
    defaultValues: selectedEquipmentType
      ? {
          id: selectedEquipmentType.id,
          name: selectedEquipmentType.name,
          model: selectedEquipmentType.model,
          lengths: selectedEquipmentType.lengths.map((l) => ({ length: l.length.toString() })),
        }
      : {
          name: "",
          model: "OBSTACLE",
          lengths: [{ length: "" }],
        },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "lengths",
  });

  // ======================================
  // UI HANDLERS
  // ======================================
  const openCreateForm = () => {
    setSelectedEquipmentType(null);
    form.reset({
      name: "",
      model: "OBSTACLE",
      lengths: [{ length: "" }],
    });
    setMode("create");
  };

  const openEditForm = (equipmentType: SafetyEquipmentType) => {
    setSelectedEquipmentType(equipmentType);
    form.reset({
      id: equipmentType.id,
      name: equipmentType.name,
      model: equipmentType.model,
      lengths: equipmentType.lengths.map((l) => ({ length: l.length.toString() })),
    });
    setMode("edit");
  };

  const handleDelete = (equipmentType: SafetyEquipmentType) => {
    deleteEquipmentTypeMutation.mutate(equipmentType.id);
  };

  const handleFormCancel = () => {
    setMode(null);
    setSelectedEquipmentType(null);
    form.reset();
  };

  const handleFormSubmit = (data: SafetyEquipmentTypeFormData) => {
    if (mode === "create") {
      createEquipmentTypeMutation.mutate(data, {
        onSuccess: handleFormCancel,
      });
      return;
    }

    if (mode === "edit" && selectedEquipmentType) {
      updateEquipmentTypeMutation.mutate(data, {
        onSuccess: handleFormCancel,
      });
    }
  };

  if (getEquipmentTypeQuery.isLoading) {
    return <div className="p-4">Chargement...</div>;
  }

  return (
    <div className="flex flex-col gap-4 w-full p-4 h-screen">
      <ListViewer
        items={getEquipmentTypeQuery.data || []}
        getId={(e) => e.id}
        getLabel={(e) => `${e.name} (${e.model})`}
        title="Types d'équipements de sécurité"
        filters={["All"]}
        onAdd={openCreateForm}
        onEdit={openEditForm}
        onDelete={handleDelete}
      />

      <Dialog open={mode !== null} onOpenChange={(v) => !v && handleFormCancel()}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {mode === "create"
                ? "Créer un équipement"
                : "Modifier un équipement"}
            </DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleFormSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom de l'équipement</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Cône de signalisation"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="model"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Modèle</FormLabel>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={mode === "edit"}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un modèle" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="OBSTACLE">Obstacle</SelectItem>
                          <SelectItem value="VEHICLE">Véhicule</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <FormLabel>Longueurs (en mètres)</FormLabel>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ length: "" })}
                  >
                    <Plus className="size-4 mr-1" />
                    Ajouter
                  </Button>
                </div>

                <div className="space-y-2">
                  {fields.map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-end">
                      <FormField
                        control={form.control}
                        name={`lengths.${index}.length`}
                        render={({ field: lengthField }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input
                                type="number"
                                step="0.1"
                                placeholder="Ex: 1.5"
                                {...lengthField}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1}
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                {form.formState.errors.lengths && (
                  <p className="text-sm font-medium text-destructive mt-2">
                    {form.formState.errors.lengths.message}
                  </p>
                )}
              </div>

              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleFormCancel}
                >
                  Annuler
                </Button>
                <Button type="submit">
                  {mode === "create" ? "Créer" : "Modifier"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
