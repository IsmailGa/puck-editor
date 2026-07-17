import { Config } from "@measured/puck";
import { Star, Heart, Shield, Zap, Sparkles, AlertCircle } from "lucide-react";

// Define the Icon mapping to Lucide Icons
const iconMap = {
  star: Star,
  heart: Heart,
  shield: Shield,
  zap: Zap,
  sparkles: Sparkles,
};

export type IconType = keyof typeof iconMap;

export interface HeroProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  align: "left" | "center";
  backgroundColor?: "white" | "midnight" | "gradient" | "softGrey";
  accentColor?: "blue" | "emerald" | "indigo" | "rose" | "purple";
  buttonVariant?: "filled" | "outline" | "minimal";
  buttonSize?: "regular" | "large" | "huge";
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: IconType;
}

export interface FeaturesGridProps {
  items: FeatureItem[];
  cardStyle?: "asymmetric" | "white" | "softBlue" | "darkSleek";
  columns?: "1" | "2" | "3";
  accentColor?: "blue" | "emerald" | "rose" | "indigo" | "amber";
}

export interface CTAProps {
  heading: string;
  buttonText: string;
  buttonLink?: string;
  backgroundColor?: "blue" | "slate" | "green" | "rose" | "purple";
  buttonVariant?: "filled" | "white" | "outline";
}

export interface TextBlockProps {
  content: string;
  backgroundColor?: "white" | "grey" | "softBlue" | "creamy";
  textAlign?: "left" | "center" | "justify";
  borderStyle?: "none" | "thin" | "dashed";
}

export interface RootProps {
  title?: string;
}

export type UserProps = {
  Hero: HeroProps;
  FeaturesGrid: FeaturesGridProps;
  CTA: CTAProps;
  TextBlock: TextBlockProps;
};

const ACCENT_COLORS = {
  blue: "text-blue-600 bg-blue-50 border-blue-100 fill-blue-600",
  emerald: "text-emerald-600 bg-emerald-50 border-emerald-100 fill-emerald-600",
  indigo: "text-indigo-600 bg-indigo-50 border-indigo-100 fill-indigo-600",
  rose: "text-rose-600 bg-rose-50 border-rose-100 fill-rose-600",
  purple: "text-purple-600 bg-purple-50 border-purple-100 fill-purple-600",
  amber: "text-amber-600 bg-amber-50 border-amber-100 fill-amber-600",
};

export const config: Config<UserProps, RootProps> = {
  root: {
    fields: {
      title: { type: "text" },
    },
    render: ({ children }) => {
      return (
        <div className="font-sans antialiased text-slate-900 bg-[#f3f4f6] min-h-screen py-10 px-4 md:px-8">
          <div className="max-w-5xl mx-auto space-y-8">
            {children}
          </div>
        </div>
      );
    },
  },
  components: {
    Hero: {
      fields: {
        title: { type: "text" },
        description: { type: "textarea" },
        buttonText: { type: "text" },
        buttonLink: { type: "text" },
        align: {
          type: "select",
          options: [
            { label: "Left Aligned", value: "left" },
            { label: "Center Aligned", value: "center" },
          ],
        },
        backgroundColor: {
          type: "select",
          options: [
            { label: "Pure White", value: "white" },
            { label: "Midnight Slate", value: "midnight" },
            { label: "Deep Indigo Gradient", value: "gradient" },
            { label: "Minimal Soft Grey", value: "softGrey" },
          ],
        },
        accentColor: {
          type: "select",
          options: [
            { label: "Blue Accent", value: "blue" },
            { label: "Emerald Accent", value: "emerald" },
            { label: "Indigo Accent", value: "indigo" },
            { label: "Rose Accent", value: "rose" },
            { label: "Purple Accent", value: "purple" },
          ],
        },
        buttonVariant: {
          type: "select",
          options: [
            { label: "Solid Filled Button", value: "filled" },
            { label: "Outline Border Button", value: "outline" },
            { label: "Minimalist Link Button", value: "minimal" },
          ],
        },
        buttonSize: {
          type: "select",
          options: [
            { label: "Regular Button", value: "regular" },
            { label: "Large Button", value: "large" },
            { label: "Huge CTA Button", value: "huge" },
          ],
        },
      },
      defaultProps: {
        title: "Create beautiful websites effortlessly",
        description: "Use our interactive visual builder to craft stunning, responsive landing pages. Tailored for creators, developers, and businesses alike.",
        buttonText: "Get Started Free",
        buttonLink: "#get-started",
        align: "center",
        backgroundColor: "white",
        accentColor: "blue",
        buttonVariant: "filled",
        buttonSize: "large",
      },
      render: ({ 
        title, 
        description, 
        buttonText, 
        buttonLink, 
        align, 
        backgroundColor = "white", 
        accentColor = "blue", 
        buttonVariant = "filled", 
        buttonSize = "large" 
      }) => {
        const isCenter = align === "center";

        // Determine Section Styling based on background
        let sectionBgClass = "bg-white border-slate-200 text-slate-900";
        let subtextColor = "text-slate-500";
        let labelBgColor = "bg-blue-50 text-blue-600 border-blue-100";

        if (backgroundColor === "midnight") {
          sectionBgClass = "bg-slate-900 border-slate-800 text-white shadow-2xl";
          subtextColor = "text-slate-400";
          labelBgColor = "bg-slate-800 text-slate-300 border-slate-700";
        } else if (backgroundColor === "gradient") {
          sectionBgClass = "bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border-slate-800 text-white shadow-2xl";
          subtextColor = "text-indigo-200/80";
          labelBgColor = "bg-indigo-500/10 text-indigo-300 border-indigo-500/20";
        } else if (backgroundColor === "softGrey") {
          sectionBgClass = "bg-slate-100/80 border-slate-200 text-slate-900";
          subtextColor = "text-slate-500";
        }

        // Accent override for visual highlight labels
        if (accentColor === "emerald") labelBgColor = "bg-emerald-50 text-emerald-600 border-emerald-100";
        if (accentColor === "rose") labelBgColor = "bg-rose-50 text-rose-600 border-rose-100";
        if (accentColor === "purple") labelBgColor = "bg-purple-50 text-purple-600 border-purple-100";
        if (accentColor === "indigo") labelBgColor = "bg-indigo-50 text-indigo-600 border-indigo-100";

        // Button styling
        let btnBg = "bg-blue-600 hover:bg-blue-700 text-white";
        if (accentColor === "emerald") btnBg = "bg-emerald-600 hover:bg-emerald-700 text-white";
        if (accentColor === "rose") btnBg = "bg-rose-600 hover:bg-rose-700 text-white";
        if (accentColor === "purple") btnBg = "bg-purple-600 hover:bg-purple-700 text-white";
        if (accentColor === "indigo") btnBg = "bg-indigo-600 hover:bg-indigo-700 text-white";

        let finalBtnClass = `${btnBg} border-transparent shadow-sm`;

        if (buttonVariant === "outline") {
          let textCol = "text-blue-600 border-blue-600 hover:bg-blue-50";
          if (accentColor === "emerald") textCol = "text-emerald-600 border-emerald-600 hover:bg-emerald-50";
          if (accentColor === "rose") textCol = "text-rose-600 border-rose-600 hover:bg-rose-50";
          if (accentColor === "purple") textCol = "text-purple-600 border-purple-600 hover:bg-purple-50";
          if (accentColor === "indigo") textCol = "text-indigo-600 border-indigo-600 hover:bg-indigo-50";
          if (backgroundColor === "midnight" || backgroundColor === "gradient") {
            textCol = "text-white border-white hover:bg-white/10";
          }
          finalBtnClass = `bg-transparent border ${textCol}`;
        } else if (buttonVariant === "minimal") {
          let textCol = "text-blue-600 hover:text-blue-700";
          if (accentColor === "emerald") textCol = "text-emerald-600 hover:text-emerald-700";
          if (accentColor === "rose") textCol = "text-rose-600 hover:text-rose-700";
          if (accentColor === "purple") textCol = "text-purple-600 hover:text-purple-700";
          if (accentColor === "indigo") textCol = "text-indigo-600 hover:text-indigo-700";
          if (backgroundColor === "midnight" || backgroundColor === "gradient") {
            textCol = "text-indigo-300 hover:text-white";
          }
          finalBtnClass = `bg-transparent border-transparent ${textCol} underline underline-offset-4`;
        }

        // Button size
        let sizeClass = "px-5 py-2.5 text-xs";
        if (buttonSize === "large") sizeClass = "px-6 py-3 text-sm";
        if (buttonSize === "huge") sizeClass = "px-8 py-4 text-base";

        return (
          <section className={`border rounded-3xl p-8 md:p-14 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden ${sectionBgClass}`}>
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
            
            <div className={`relative z-10 flex flex-col ${isCenter ? "items-center text-center" : "items-start text-left"} max-w-3xl ${isCenter ? "mx-auto" : ""}`}>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border mb-6 uppercase tracking-wider ${labelBgColor}`}>
                <Sparkles className="w-3 h-3" /> Fully Customizable Bento Hero
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                {title || "Double-click to edit title"}
              </h1>
              <p className={`text-sm md:text-base mb-8 max-w-2xl leading-relaxed ${subtextColor}`}>
                {description || "Double-click to edit description."}
              </p>
              {buttonText && (
                <a
                  href={buttonLink || "#"}
                  className={`inline-flex items-center justify-center font-bold transition-all rounded-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${finalBtnClass} ${sizeClass}`}
                  onClick={(e) => e.preventDefault()}
                >
                  {buttonText}
                </a>
              )}
            </div>
          </section>
        );
      },
    },
    FeaturesGrid: {
      fields: {
        cardStyle: {
          type: "select",
          options: [
            { label: "Geometric Bento Box Style (Featured First Card)", value: "asymmetric" },
            { label: "Minimalist Elegant White", value: "white" },
            { label: "Cool Translucent Soft Blue", value: "softBlue" },
            { label: "High-Contrast Dark Cyber", value: "darkSleek" },
          ],
        },
        columns: {
          type: "select",
          options: [
            { label: "3 Columns Layout", value: "3" },
            { label: "2 Columns Layout", value: "2" },
            { label: "1 Column Grid", value: "1" },
          ],
        },
        accentColor: {
          type: "select",
          options: [
            { label: "Blue Accent Theme", value: "blue" },
            { label: "Emerald Green Theme", value: "emerald" },
            { label: "Rose Crimson Theme", value: "rose" },
            { label: "Indigo Royal Theme", value: "indigo" },
            { label: "Amber Gold Theme", value: "amber" },
          ],
        },
        items: {
          type: "array",
          arrayFields: {
            title: { type: "text" },
            description: { type: "textarea" },
            icon: {
              type: "select",
              options: [
                { label: "Zap Icon", value: "zap" },
                { label: "Shield Icon", value: "shield" },
                { label: "Star Icon", value: "star" },
                { label: "Heart Icon", value: "heart" },
                { label: "Sparkles Icon", value: "sparkles" },
              ],
            },
          },
          getItemSummary: (item, index) => item.title || `Feature ${index + 1}`,
        },
      },
      defaultProps: {
        cardStyle: "asymmetric",
        columns: "3",
        accentColor: "blue",
        items: [
          {
            title: "Lightning Fast Performance",
            description: "Built on top of optimized architectures ensuring ultra-fast load times for your clients and users.",
            icon: "zap",
          },
          {
            title: "Secured by Default",
            description: "We employ enterprise-grade security protocols to protect your layout config and generated pages.",
            icon: "shield",
          },
          {
            title: "Delightful Aesthetics",
            description: "A gorgeous layout system tailored with Tailwind CSS that makes everything look premium right out of the box.",
            icon: "sparkles",
          },
        ],
      },
      render: ({ items = [], cardStyle = "asymmetric", columns = "3", accentColor = "blue" }) => {
        let gridCols = "md:grid-cols-3";
        if (columns === "2") gridCols = "md:grid-cols-2";
        if (columns === "1") gridCols = "grid-cols-1";

        return (
          <section className={`grid grid-cols-1 ${gridCols} gap-6`}>
            {items.map((item, index) => {
              const IconComponent = iconMap[item.icon] || AlertCircle;
              
              let cardBg = "bg-white text-slate-900 border-slate-200";
              let iconWrapperBg = ACCENT_COLORS[accentColor] || ACCENT_COLORS.blue;
              let columnSpan = "col-span-1";
              let textMuted = "text-slate-500";

              if (cardStyle === "asymmetric") {
                if (index === 0) {
                  // Asymmetric Bento Highlight style
                  columnSpan = columns === "3" ? "md:col-span-2" : "col-span-1";
                  cardBg = "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white border-slate-800 shadow-md";
                  iconWrapperBg = "bg-white/10 text-white border-white/20";
                  textMuted = "text-slate-300";
                } else if (index === 2) {
                  cardBg = "bg-blue-50/60 text-slate-900 border-blue-100/80";
                  iconWrapperBg = "bg-blue-600 text-white shadow-sm";
                }
              } else if (cardStyle === "white") {
                cardBg = "bg-white text-slate-900 border-slate-200 hover:border-slate-300";
              } else if (cardStyle === "softBlue") {
                cardBg = "bg-blue-50/50 text-slate-950 border-blue-100";
                iconWrapperBg = "bg-blue-600 text-white shadow-sm";
              } else if (cardStyle === "darkSleek") {
                cardBg = "bg-slate-900 text-white border-slate-800 shadow-xl";
                iconWrapperBg = "bg-indigo-500/20 text-indigo-300 border-indigo-500/30";
                textMuted = "text-slate-400";
              }

              return (
                <div
                  key={index}
                  className={`p-8 border rounded-3xl ${cardBg} ${columnSpan} shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between group min-h-[220px]`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-xl border flex items-center justify-center ${iconWrapperBg} group-hover:rotate-12 transition-all duration-300`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono opacity-40 font-semibold">0{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight mb-2">
                      {item.title || "Feature Title"}
                    </h3>
                    <p className={`text-xs md:text-sm leading-relaxed ${textMuted}`}>
                      {item.description || "Feature description goes here. Click to edit."}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
        );
      },
    },
    CTA: {
      fields: {
        heading: { type: "text" },
        buttonText: { type: "text" },
        buttonLink: { type: "text" },
        backgroundColor: {
          type: "select",
          options: [
            { label: "Modern Blue Gradient", value: "blue" },
            { label: "Sleek Carbon Slate", value: "slate" },
            { label: "Organic Eco Green", value: "green" },
            { label: "Rose Pink Crimson", value: "rose" },
            { label: "Royal Purple", value: "purple" },
          ],
        },
        buttonVariant: {
          type: "select",
          options: [
            { label: "Classic White Glassy", value: "white" },
            { label: "Solid Colored Block", value: "filled" },
            { label: "Transparent Outline", value: "outline" },
          ],
        },
      },
      defaultProps: {
        heading: "Ready to launch your new landing page today?",
        buttonText: "Get Started Now",
        buttonLink: "#get-started",
        backgroundColor: "blue",
        buttonVariant: "white",
      },
      render: ({ heading, buttonText, buttonLink, backgroundColor = "blue", buttonVariant = "white" }) => {
        let bgStyle = "bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-blue-700 shadow-blue-100";
        let btnStyle = "bg-white text-blue-600 hover:bg-slate-50 border-slate-100";

        if (backgroundColor === "slate") {
          bgStyle = "bg-gradient-to-br from-slate-900 to-slate-950 text-white border-slate-800 shadow-slate-900/10";
          btnStyle = "bg-white text-slate-900 hover:bg-slate-50 border-slate-100";
        } else if (backgroundColor === "green") {
          bgStyle = "bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-700 shadow-emerald-100";
          btnStyle = "bg-white text-emerald-700 hover:bg-slate-50 border-slate-100";
        } else if (backgroundColor === "rose") {
          bgStyle = "bg-gradient-to-r from-rose-600 to-pink-700 text-white border-rose-700 shadow-rose-100";
          btnStyle = "bg-white text-rose-700 hover:bg-slate-50 border-slate-100";
        } else if (backgroundColor === "purple") {
          bgStyle = "bg-gradient-to-r from-purple-600 to-violet-800 text-white border-purple-700 shadow-purple-100";
          btnStyle = "bg-white text-purple-700 hover:bg-slate-50 border-slate-100";
        }

        if (buttonVariant === "filled") {
          btnStyle = "bg-slate-900 text-white hover:bg-slate-800 border-transparent shadow-md";
        } else if (buttonVariant === "outline") {
          btnStyle = "bg-transparent text-white border-white hover:bg-white/10";
        }

        return (
          <section className="py-2">
            <div className={`p-8 md:p-10 border rounded-3xl ${bgStyle} flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm relative overflow-hidden`}>
              <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
              <div className="max-w-xl text-center md:text-left relative z-10">
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
                  {heading || "Action Title Here"}
                </h2>
              </div>
              <div className="relative z-10 flex-shrink-0">
                {buttonText && (
                  <a
                    href={buttonLink || "#"}
                    className={`inline-flex items-center justify-center px-6 py-3 font-bold text-xs rounded-xl transition-all border shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${btnStyle}`}
                    onClick={(e) => e.preventDefault()}
                  >
                    {buttonText}
                  </a>
                )}
              </div>
            </div>
          </section>
        );
      },
    },
    TextBlock: {
      fields: {
        content: { type: "textarea" },
        backgroundColor: {
          type: "select",
          options: [
            { label: "Clean Pure White", value: "white" },
            { label: "Minimalist Soft Grey", value: "grey" },
            { label: "Aesthetic Soft Blue Tint", value: "softBlue" },
            { label: "Warm Creamy Beige Tint", value: "creamy" },
          ],
        },
        textAlign: {
          type: "select",
          options: [
            { label: "Align Left", value: "left" },
            { label: "Align Center", value: "center" },
            { label: "Align Justified", value: "justify" },
          ],
        },
        borderStyle: {
          type: "select",
          options: [
            { label: "No Border Wrapper", value: "none" },
            { label: "Thin Slate Border", value: "thin" },
            { label: "Dashed Blueprint Accent", value: "dashed" },
          ],
        },
      },
      defaultProps: {
        content: "This is a rich text block where you can write about your story, mission, or specific technical aspects of your services.\n\nYou can separate text into paragraphs easily. This custom block takes care of paragraph spacing, making long-form descriptions highly readable.",
        backgroundColor: "white",
        textAlign: "left",
        borderStyle: "thin",
      },
      render: ({ content, backgroundColor = "white", textAlign = "left", borderStyle = "thin" }) => {
        const paragraphs = (content || "").split("\n");

        let bgClass = "bg-white border-slate-200 text-slate-800";
        if (backgroundColor === "grey") bgClass = "bg-slate-100 border-slate-200 text-slate-800";
        if (backgroundColor === "softBlue") bgClass = "bg-blue-50/60 border-blue-100 text-slate-900";
        if (backgroundColor === "creamy") bgClass = "bg-amber-50/50 border-amber-100 text-slate-900";

        let borderClass = "";
        if (borderStyle === "thin") borderClass = "border";
        if (borderStyle === "dashed") borderClass = "border border-dashed border-blue-300";

        let alignClass = "text-left";
        if (textAlign === "center") alignClass = "text-center mx-auto";
        if (textAlign === "justify") alignClass = "text-justify";

        return (
          <section className={`rounded-3xl p-8 md:p-10 shadow-sm ${bgClass} ${borderClass}`}>
            <div className={`flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-6 ${textAlign === "center" ? "justify-center" : ""}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              Detailed Context / Information
            </div>
            <div className={`prose prose-slate max-w-none text-slate-500 space-y-4 text-xs md:text-sm leading-relaxed ${alignClass}`}>
              {paragraphs.map((p, index) => (
                <p key={index} className={p.trim() === "" ? "h-2" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </section>
        );
      },
    },
  },
};

