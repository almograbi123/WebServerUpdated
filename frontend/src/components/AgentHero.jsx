import { MessageCircle, Award, Star, Phone, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

export default function AgentHero() {
  const wa = '972528070128'; // Temporary hardcode to ensure functionality
  const waHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent("שלום עמית, מחפש/ת נכס בקריית אונו והאזור")}` : null;

  const achievements = [
    "מעל 150 עסקאות מוצלחות",
    "מתמחה בקריית אונו והסביבה", 
    "שירות אישי ומקצועי",
    "ליווי מלא עד מסירת מפתח"
  ];

  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div className="space-y-8 text-right">
            <div className="space-y-4">
              <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-lg px-4 py-2">
                יועץ ומשווק נדל״ן מוסמך
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-tight">
                עמית וולף
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                התאמת דירה מדויקת בקריית אונו והאזור. שירות אישי ושקוף מתחילת הדרך עד מסירת המפתח.
                עם ניסיון עשיר ומחויבות מלאה ללקוחותיי.
              </p>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 space-x-reverse bg-white/70 backdrop-blur-sm px-4 py-3 rounded-xl shadow-sm border border-emerald-100 hover:shadow-md transition-all duration-200">
                  <Award className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-800 text-right">{achievement}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              {waHref && (
                <Button 
                  asChild
                  size="lg" 
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  <a href={waHref} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-5 w-5 ml-2" />
                    דברו איתי עכשיו ב-WhatsApp
                  </a>
                </Button>
              )}
              
              <Button 
                asChild
                size="lg" 
                variant="outline" 
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 shadow-md hover:shadow-lg transition-all duration-200"
              >
                <a href="tel:+972528070128">
                  <Phone className="h-5 w-5 ml-2" />
                  התקשרו עכשיו
                </a>
              </Button>
            </div>
          </div>

          {/* Agent Photo & Info Card */}
          <div className="relative">
            <div className="relative">
              {/* Decorative Background */}
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-2xl opacity-20"></div>
              
              <Card className="relative bg-white/90 backdrop-blur-sm shadow-2xl border-0 overflow-hidden">
                <CardContent className="p-0">
                  {/* Agent Photo */}
                  <div className="relative">
                    <img 
                      src={require('../assets/new-agent-photo.jpg')}
                      alt="עמית וולף - יועץ ומשווק נדל״ן" 
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  
                  {/* Contact Info */}
                  <div className="p-8 space-y-6">
                    <div className="text-center space-y-2">
                      <h3 className="text-2xl font-bold text-gray-900">עמית וולף</h3>
                      <p className="text-emerald-600 font-semibold">יועץ ומשווק נדל״ן מוסמך</p>
                      <div className="flex items-center justify-center space-x-1 space-x-reverse">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                        <span className="text-sm text-gray-600 mr-2">דירוג מעולה</span>
                      </div>
                    </div>
                    
                    {/* Contact Details */}
                    <div className="space-y-4 pt-6 border-t border-gray-100">
                      <div className="flex items-center justify-center space-x-3 space-x-reverse">
                        <Phone className="h-5 w-5 text-emerald-600" />
                        <span className="font-medium text-gray-800">052-807-0128</span>
                      </div>
                      <div className="flex items-center justify-center space-x-3 space-x-reverse">
                        <Mail className="h-5 w-5 text-emerald-600" />
                        <span className="font-medium text-gray-800">amit@wolf-realestate.com</span>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div className="pt-6 border-t border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-3 text-center">התמחויות:</h4>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {["דירות", "פנטהאוזים", "דירות גן", "השקעות"].map((specialty, index) => (
                          <Badge key={index} variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}