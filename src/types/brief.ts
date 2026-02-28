export interface CastMember {
    real_person: string;
    their_role: string;
    energy: string;
    played_by: string;
    reason: string;
}

export interface CastingBrief {
    show_title: string;
    tagline: string;
    genre: string;
    tone: string;
    comp_titles: string[];
    cast: CastMember[];
    the_real_theme: string;
    the_scene: string;
    episode_1_synopsis: string;
    poster_prompt: string;
}
