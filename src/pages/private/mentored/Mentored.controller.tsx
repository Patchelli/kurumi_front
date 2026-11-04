import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { activityMapper } from "@business/mappers/activity.mapper";
import { activityService } from "@business/service/Activity.service";
import { mentoredService } from "@business/service/Mentored.service";
import type { TMentoredListItem, TMentoredResponse } from "@business/dto/response/mentored.response";
import type { TActivityResponse } from "@business/dto/response/activity.response";
import { getTokenProperty } from "@src/utils/localStorageProperty";
import { toastMessage } from "@src/utils/toastMessage";
import { mentoredFormSchema, type TMentoredForm } from "./Mentored.types";
import type { TCreateTaskForm, TTaskItem } from "@pages/private/tasks/Tasks.types";
import { openCreateTaskModal } from "@pages/private/tasks/createTaskModal/CreateTaskModal.controller";

const defaultValues: TMentoredForm = {
  name: "", email: "", password: "", confirmPassword: "",
  personalData: { socialName: "", cellPhone: "", document: "", birthDate: "", profileImageType: "default" },
};

export const useMentoredController = () => {
  const [mentoreds, setMentoreds] = useState<TMentoredListItem[]>([]);
  const [activities, setActivities] = useState<TActivityResponse[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isFormOpen, setFormOpen] = useState(false);
  const [isSaving, setSaving] = useState(false);
  const [editingMentored, setEditingMentored] = useState<TMentoredResponse | null>(null);
  const [selectedMentoredId, setSelectedMentoredId] = useState<string | null>(null);
  const form = useForm<TMentoredForm>({ resolver: zodResolver(mentoredFormSchema), defaultValues });

  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [page, tasks] = await Promise.all([mentoredService.findAll(), activityService.findAll()]);
      setMentoreds((page.items ?? []).map((mentored) => ({
        ...mentored,
        status: mentored.status === true ? "active" : "inactive",
      })));
      setActivities(tasks ?? []);
    } catch { setError("Não foi possível carregar os mentorados agora."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const tasksByMentored = useMemo(() => new Map(mentoreds.map((mentored) => [
    mentored.id,
    activities.filter((activity) => activity.mentoredId === mentored.id),
  ])), [activities, mentoreds]);

  const openCreate = () => { setEditingMentored(null); form.reset(defaultValues); setFormOpen(true); };
  const openEdit = async (mentored: TMentoredListItem) => {
    try {
      const detail = await mentoredService.findById(mentored.id);
      if (!detail) throw new Error();
      setEditingMentored(detail);
      form.reset({ name: detail.name, email: detail.email, password: "", confirmPassword: "", personalData: { socialName: detail.personalData.socialName || detail.name, cellPhone: detail.personalData.cellPhone ?? "", document: detail.personalData.document, birthDate: detail.personalData.birthDate.slice(0, 10), profileImageType: "default" } });
      setFormOpen(true);
    } catch { toastMessage("Não foi possível carregar os dados do mentorado.", "error"); }
  };
  const closeCreate = () => { form.reset(defaultValues); setEditingMentored(null); setFormOpen(false); };

  const submit = form.handleSubmit(async (value) => {
    setSaving(true);
    try {
      if (!editingMentored && value.password.length < 6) {
        form.setError("password", { message: "A senha deve ter pelo menos 6 caracteres." });
        return;
      }
      const saved = editingMentored
        ? await mentoredService.update({ userId: editingMentored.id, name: value.name, email: value.email, personalData: value.personalData })
        : await mentoredService.register(value);
      if (!saved) throw new Error();
      toastMessage(editingMentored ? "Dados do mentorado atualizados." : "Mentorado criado. Ele já pode entrar com o e-mail e senha definidos.", "success");
      closeCreate(); await refresh();
    } catch { form.setError("root", { message: "Não foi possível criar o mentorado. Confira os dados e tente novamente." }); }
    finally { setSaving(false); }
  });

  const toggleStatus = async (mentored: TMentoredListItem) => {
    try {
      if (!await mentoredService.activateDeactivate(mentored.id)) throw new Error();
      toastMessage(mentored.status === "active" ? "Mentorado desativado." : "Mentorado ativado.", "success");
      await refresh();
    } catch { toastMessage("Não foi possível alterar o acesso do mentorado.", "error"); }
  };

  const approve = async (activityId: number) => {
    try {
      if (!await activityService.approve(activityId)) throw new Error();
      toastMessage("Tarefa aprovada e recompensa liberada.", "success");
      await refresh();
    } catch { toastMessage("Não foi possível aprovar esta tarefa.", "error"); }
  };
  const disapprove = async (activityId: number) => {
    try {
      if (!await activityService.disapprove(activityId)) throw new Error();
      toastMessage("Tarefa devolvida para o mentorado.", "success");
      await refresh();
    } catch { toastMessage("Não foi possível reprovar esta tarefa.", "error"); }
  };

  const createTask = async (task: TCreateTaskForm) => {
    if (await activityService.register(activityMapper.toRequest(task)) <= 0) throw new Error();
    toastMessage("Tarefa criada para o mentorado.", "success");
    await refresh();
  };
  const updateTask = async (task: TTaskItem, values: TCreateTaskForm) => {
    if (await activityService.update(task.id, activityMapper.toRequest(values)) <= 0) throw new Error();
    await refresh();
  };
  const currentUserId = String(getTokenProperty("nameid") ?? "");
  const selectedMentored = mentoreds.find((mentored) => mentored.id === selectedMentoredId) ?? null;
  const selectedTasks = selectedMentoredId ? tasksByMentored.get(selectedMentoredId) ?? [] : [];
  return { mentoreds, tasksByMentored, isLoading, error, refresh, isFormOpen, openCreate, openEdit, closeCreate, editingMentored, form, isSaving, submit, toggleStatus, approve, disapprove, currentUserId, selectedMentored, selectedTasks, setSelectedMentoredId, openTaskCreation: () => selectedMentoredId && openCreateTaskModal(selectedMentoredId), createTask, updateTask, loadPartners: async () => [] };
};
