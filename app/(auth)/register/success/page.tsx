import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RegisterSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Cuenta creada</CardTitle>
          <CardDescription>
            Revisa tu correo para confirmar tu cuenta. Luego podrás crear tu
            tienda y empezar a añadir productos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            ¿Ya confirmaste? Inicia sesión y crea tu tienda con un slug único
            (ej: mi-tienda) para acceder en mi-tienda.tudominio.com
          </p>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button asChild className="flex-1">
            <Link href="/login">Iniciar sesión</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href="/create-store">Crear tienda</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
