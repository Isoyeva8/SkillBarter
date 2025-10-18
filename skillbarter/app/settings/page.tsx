"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Bell, Globe, Lock, Moon, Sun, User } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { useTheme } from "@/contexts/theme-context"
import { getTranslation, type Language } from "@/lib/translations"

export default function SettingsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const { language, setLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!user) return null

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container max-w-4xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">{getTranslation(language, "accountSettings")}</h1>
            <p className="text-muted-foreground">
              {language === "uz"
                ? "Hisob sozlamalaringizni boshqaring"
                : language === "ru"
                  ? "Управляйте настройками вашего аккаунта"
                  : "Manage your account settings and preferences"}
            </p>
          </div>

          <div className="space-y-6">
            {/* Account Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  {language === "uz"
                    ? "Hisob Maʼlumotlari"
                    : language === "ru"
                      ? "Информация об аккаунте"
                      : "Account Information"}
                </CardTitle>
                <CardDescription>
                  {language === "uz"
                    ? "Shaxsiy maʼlumotlaringizni yangilang"
                    : language === "ru"
                      ? "Обновите вашу личную информацию"
                      : "Update your personal information"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{language === "uz" ? "Ism" : language === "ru" ? "Имя" : "Name"}</Label>
                  <Input id="name" defaultValue={user.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{getTranslation(language, "email")}</Label>
                  <Input id="email" type="email" defaultValue={user.email} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">
                    {language === "uz" ? "Biografiya" : language === "ru" ? "Биография" : "Bio"}
                  </Label>
                  <Input
                    id="bio"
                    placeholder={
                      language === "uz"
                        ? "Oʻzingiz haqingizda yozing..."
                        : language === "ru"
                          ? "Расскажите о себе..."
                          : "Tell us about yourself..."
                    }
                  />
                </div>
                <Button>{language === "uz" ? "Saqlash" : language === "ru" ? "Сохранить" : "Save Changes"}</Button>
              </CardContent>
            </Card>

            {/* Appearance Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {theme === "light" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  {language === "uz" ? "Koʻrinish" : language === "ru" ? "Внешний вид" : "Appearance"}
                </CardTitle>
                <CardDescription>
                  {language === "uz"
                    ? "Mavzu va til sozlamalarini sozlang"
                    : language === "ru"
                      ? "Настройте тему и язык"
                      : "Customize theme and language preferences"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>{getTranslation(language, "theme")}</Label>
                    <p className="text-sm text-muted-foreground">
                      {theme === "light" ? getTranslation(language, "lightMode") : getTranslation(language, "darkMode")}
                    </p>
                  </div>
                  <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    {getTranslation(language, "language")}
                  </Label>
                  <div className="grid gap-2">
                    {[
                      { code: "en" as Language, name: "English", flag: "🇬🇧" },
                      { code: "uz" as Language, name: "O'zbek", flag: "🇺🇿" },
                      { code: "ru" as Language, name: "Русский", flag: "🇷🇺" },
                    ].map((lang) => (
                      <Button
                        key={lang.code}
                        variant={language === lang.code ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => setLanguage(lang.code)}
                      >
                        <span className="mr-2">{lang.flag}</span>
                        {lang.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  {getTranslation(language, "notifications")}
                </CardTitle>
                <CardDescription>
                  {language === "uz"
                    ? "Bildirishnoma sozlamalarini boshqaring"
                    : language === "ru"
                      ? "Управляйте настройками уведомлений"
                      : "Manage your notification preferences"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>
                      {language === "uz"
                        ? "Email Bildirshnomalari"
                        : language === "ru"
                          ? "Email уведомления"
                          : "Email Notifications"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "uz"
                        ? "Yangiliklar va yangilanishlarni oling"
                        : language === "ru"
                          ? "Получайте новости и обновления"
                          : "Receive news and updates"}
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>
                      {language === "uz"
                        ? "Kurs Eslatmalari"
                        : language === "ru"
                          ? "Напоминания о курсах"
                          : "Course Reminders"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "uz"
                        ? "Kurslaringiz haqida eslatmalar"
                        : language === "ru"
                          ? "Напоминания о ваших курсах"
                          : "Get reminders about your courses"}
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>
                      {language === "uz"
                        ? "Almashinuv Takliflari"
                        : language === "ru"
                          ? "Предложения обмена"
                          : "Exchange Offers"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "uz"
                        ? "Yangi almashinuv takliflari haqida xabar oling"
                        : language === "ru"
                          ? "Получайте уведомления о новых предложениях"
                          : "Get notified about new exchange offers"}
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  {getTranslation(language, "privacy")}
                </CardTitle>
                <CardDescription>
                  {language === "uz"
                    ? "Maxfiylik sozlamalarini boshqaring"
                    : language === "ru"
                      ? "Управляйте настройками конфиденциальности"
                      : "Manage your privacy settings"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>
                      {language === "uz"
                        ? "Profil Koʻrinishi"
                        : language === "ru"
                          ? "Видимость профиля"
                          : "Profile Visibility"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "uz"
                        ? "Profilingizni boshqalarga koʻrsatish"
                        : language === "ru"
                          ? "Показывать ваш профиль другим"
                          : "Make your profile visible to others"}
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>
                      {language === "uz"
                        ? "Koʻnikmalarni Koʻrsatish"
                        : language === "ru"
                          ? "Показывать навыки"
                          : "Show Skills"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {language === "uz"
                        ? "Koʻnikmalaringizni boshqalarga koʻrsatish"
                        : language === "ru"
                          ? "Показывать ваши навыки другим"
                          : "Display your skills to others"}
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
