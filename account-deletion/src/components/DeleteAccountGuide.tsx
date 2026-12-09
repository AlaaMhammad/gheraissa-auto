import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/289038f0a48659ed43f975948fbd594863bf39cc.png";
import step2Image from "figma:asset/4adce92fa84c0e6ea4e2d9808f912d43b015d89c.png";
import step3Image from "figma:asset/76b4d81155d574b82b8da9428ced4242f0d8dfd4.png";
import logoImage from "figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على الملف الشخصي",
      description: "في أسفل التطبيق، اضغط على \"الملف الشخصي\" (في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة الحساب الشخصي.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الإعدادات، قم بالتمرير للأسفل حتى نهاية الصفحة، ثم اضغط على زر "حذف الحساب" باللون الأحمر.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تأكيد بعنوان "حذف الحساب" مع تحذير. اقرأ التحذير بعناية، ثم اضغط على زر "نعم، احذف الحساب" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-neutral-900 to-stone-950" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-black via-zinc-950 to-red-950 text-white py-16 px-4 shadow-2xl border-b-2 border-red-600">
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="GHERAISSA AUTO Logo" 
            className="w-64 h-64 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2 font-bold">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1 text-red-500">GHERAISSA AUTO</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-gradient-to-r from-red-950 to-red-900 border-r-4 border-red-600 p-6 rounded-3xl mb-12 flex gap-4 shadow-lg">
          <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-red-200 text-lg mb-2 font-semibold">تحذير هام</h3>
            <p className="text-red-300">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك الشخصية بشكل نهائي من GHERAISSA AUTO.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-gradient-to-br from-zinc-900 to-neutral-900 rounded-3xl shadow-2xl p-8 hover:shadow-red-900/20 transition-shadow border-2 border-red-900/30">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0 shadow-lg shadow-red-900/50">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-red-500" />
                    </div>
                    <h3 className="text-3xl text-white mb-4 font-bold">{step.title}</h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-black rounded-3xl p-4 shadow-inner border-2 border-red-900/50">
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-2xl"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-red-600 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}