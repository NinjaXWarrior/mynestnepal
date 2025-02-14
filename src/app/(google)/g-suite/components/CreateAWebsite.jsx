import React from "react";

function CreateAWebsite() {
  return (
    <section class="lg:px-16 pt-16 pb-0 flex flex-col grow-0 justify-center items-center">
      <div class="container mx-auto md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center pb-12">
          <h3 class="text-center font-bold text-4xl font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center">
            Conduct HD video meetings
          </h3>
          <p class="md:text-center text-xl text-[#2A2A2A] font-[500]">
            Host HD video conferences with Google Meet for up to 250
            participants within or outside your team. Get great features like
            built-in screen-sharing, automatic focus on whoever is speaking,
            intelligent muting to prevent background noise.
          </p>
        </div>

        <div class="flex w-full justify-center">
          <video
            src="/video/gsuite/gsuite_video.webm"
            type="video/webm"
            autoPlay
            loop
          />
        </div>
      </div>
    </section>
  );
}

export default CreateAWebsite;
