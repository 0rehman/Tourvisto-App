import { Button } from "./ui/button";

interface BannerProps {
  heading?: string
  sectionText?: string
  buttonText?: string
}

export default function Banner({ heading = "Plan Your Trip with Ease", sectionText = "Customize your travel itinerary in minutes—pick your destination, set your preferences, and explore with confidence.", buttonText = "Get Started" }: BannerProps) {
  return <section className="banner-section pb-[80px]">
    <div className="banner-wrapper min-h-[680px]">
      <div className="container">
        <div className="banner-text mt-[80px] relative">
          <div className="text_wrap max-w-[514px] w-full">
            <h1>{heading}</h1>
            <p>{sectionText}</p>
            <div className="button_wrap">
              <Button className="h-[56px] w-[209px]">
                {buttonText}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
}