import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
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
import { Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const applicationSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  whatsapp: z.string().min(10, "WhatsApp deve ter pelo menos 10 dígitos"),
  currentSituation: z.string().min(1, "Selecione sua situação atual"),
  experience: z.string().min(1, "Selecione seu nível de experiência"),
  investment: z.string().min(1, "Selecione sua capacidade de investimento"),
  goals: z.string().min(20, "Descreva seus objetivos com pelo menos 20 caracteres"),
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

export default function Aplicar() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      currentSituation: "",
      experience: "",
      investment: "",
      goals: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ApplicationFormData) => {
      return await apiRequest("POST", "/api/applications", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Aplicação enviada com sucesso!",
        description: "Entraremos em contato em breve.",
      });
    },
    onError: () => {
      toast({
        title: "Erro ao enviar aplicação",
        description: "Por favor, tente novamente mais tarde.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ApplicationFormData) => {
    mutation.mutate(data);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-4" data-testid="text-success-title">
            Aplicação Enviada!
          </h1>
          <p className="text-muted-foreground mb-8" data-testid="text-success-message">
            Obrigado por se aplicar para a consultoria. Nossa equipe analisará sua aplicação e entraremos em contato em breve através do WhatsApp informado.
          </p>
          <Link href="/">
            <Button variant="outline" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para o início
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-form-title">
            Aplicação para <span className="text-primary">Consultoria</span>
          </h1>
          <p className="text-muted-foreground">
            Preencha o formulário abaixo para se aplicar para a consultoria de Influencer Marketing USA com Guilherme Gomes.
          </p>
        </div>

        {/* Form */}
        <div className="bg-card border border-border rounded-lg p-6 md:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome completo</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Seu nome completo"
                        data-testid="input-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        placeholder="seu@email.com"
                        data-testid="input-email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* WhatsApp */}
              <FormField
                control={form.control}
                name="whatsapp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>WhatsApp (com DDD)</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="(11) 99999-9999"
                        data-testid="input-whatsapp"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Current Situation */}
              <FormField
                control={form.control}
                name="currentSituation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Qual sua situação atual?</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-situation">
                          <SelectValue placeholder="Selecione uma opção" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="clt">CLT / Empregado</SelectItem>
                        <SelectItem value="autonomo">Autônomo / Freelancer</SelectItem>
                        <SelectItem value="empresario">Empresário</SelectItem>
                        <SelectItem value="estudante">Estudante</SelectItem>
                        <SelectItem value="desempregado">Buscando oportunidade</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Experience */}
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experiência com marketing digital</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-experience">
                          <SelectValue placeholder="Selecione uma opção" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="nenhuma">Nenhuma experiência</SelectItem>
                        <SelectItem value="iniciante">Iniciante (menos de 1 ano)</SelectItem>
                        <SelectItem value="intermediario">Intermediário (1-3 anos)</SelectItem>
                        <SelectItem value="avancado">Avançado (mais de 3 anos)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Investment */}
              <FormField
                control={form.control}
                name="investment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Capacidade de investimento mensal</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-investment">
                          <SelectValue placeholder="Selecione uma opção" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ate1k">Até R$ 1.000</SelectItem>
                        <SelectItem value="1k-5k">R$ 1.000 - R$ 5.000</SelectItem>
                        <SelectItem value="5k-10k">R$ 5.000 - R$ 10.000</SelectItem>
                        <SelectItem value="10k-50k">R$ 10.000 - R$ 50.000</SelectItem>
                        <SelectItem value="mais50k">Mais de R$ 50.000</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Goals */}
              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quais são seus objetivos com a consultoria?</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Conte-nos sobre seus objetivos, expectativas e o que espera alcançar com a consultoria..."
                        rows={4}
                        data-testid="input-goals"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={mutation.isPending}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 h-auto"
                data-testid="button-submit"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "ENVIAR APLICAÇÃO"
                )}
              </Button>
            </form>
          </Form>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-6">
          Ao enviar este formulário, você concorda em receber comunicações sobre a consultoria.
        </p>
      </div>
    </div>
  );
}
