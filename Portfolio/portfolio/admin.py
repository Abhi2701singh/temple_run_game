from django.contrib import admin
from .models import (
    Profile, Stat, Philosophy, SkillCategory, Skill,
    CurrentlyExploring, Experience, Project, Education,
    Achievement, Certification, JourneyMilestone, Hobby,
    Value, Testimonial, BlogPost, ContactMessage
)

admin.site.site_header = "Abhinav Singh | Portfolio Administration"
admin.site.site_title = "Abhinav Singh Portfolio Admin"
admin.site.index_title = "Portfolio Content Management Control Panel"


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "roles", "location", "email", "is_active", "updated_at")
    fieldsets = (
        ("Personal Identity", {
            "fields": ("name", "roles", "hero_greeting", "hero_tagline", "hero_intro", "is_active")
        }),
        ("About Me Narrative", {
            "fields": ("about_title", "about_intro", "about_journey", "about_motivation")
        }),
        ("Personal Info Card", {
            "fields": ("location", "current_role", "availability", "interests")
        }),
        ("Media & Links", {
            "fields": (
                "profile_image", "resume_file", "resume_view_link",
                "github_url", "github_username", "linkedin_url",
                "email", "phone"
            )
        }),
        ("SEO & Extra", {
            "fields": ("meta_description",),
            "classes": ("collapse",)
        }),
    )


@admin.register(Stat)
class StatAdmin(admin.ModelAdmin):
    list_display = ("label", "value", "suffix", "icon", "order")
    list_editable = ("value", "order")
    ordering = ("order",)


@admin.register(Philosophy)
class PhilosophyAdmin(admin.ModelAdmin):
    list_display = ("title", "icon", "accent_color", "order")
    list_editable = ("order",)
    ordering = ("order",)


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1
    fields = ("name", "description", "level", "icon_class", "order")


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "order")
    list_editable = ("order",)
    inlines = [SkillInline]
    ordering = ("order",)


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "level", "description", "order")
    list_filter = ("category",)
    list_editable = ("level", "order")
    search_fields = ("name", "description")
    ordering = ("category", "order")


@admin.register(CurrentlyExploring)
class CurrentlyExploringAdmin(admin.ModelAdmin):
    list_display = ("technology", "progress", "next_goal", "order")
    list_editable = ("order",)
    ordering = ("order",)


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("role", "company", "duration", "location", "order")
    list_editable = ("order",)
    search_fields = ("role", "company", "technologies")
    ordering = ("order",)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "category_label", "is_featured", "order", "created_at")
    list_filter = ("category", "is_featured")
    list_editable = ("is_featured", "order")
    search_fields = ("title", "technologies", "short_description")
    prepopulated_fields = {"slug": ("title",)}
    fieldsets = (
        ("Overview", {
            "fields": ("title", "slug", "category", "category_label", "short_description", "is_featured", "order")
        }),
        ("Case Study: Foundational", {
            "fields": ("problem", "idea", "solution", "architecture", "technologies", "features")
        }),
        ("Case Study: Execution & Insights", {
            "fields": ("data_analyzed", "implementation", "challenges", "results", "learnings")
        }),
        ("Media & Links", {
            "fields": ("image", "live_demo_url", "github_url")
        }),
    )


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ("degree", "institution", "period", "score", "order")
    list_editable = ("order",)
    ordering = ("order",)


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "date", "order")
    list_editable = ("order",)
    ordering = ("order",)


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ("title", "organization", "issue_date", "grade_or_type", "order")
    list_editable = ("order",)
    ordering = ("order",)


@admin.register(JourneyMilestone)
class JourneyMilestoneAdmin(admin.ModelAdmin):
    list_display = ("year", "title", "order")
    list_editable = ("order",)
    ordering = ("order",)


@admin.register(Hobby)
class HobbyAdmin(admin.ModelAdmin):
    list_display = ("name", "icon", "has_content", "order")
    list_editable = ("order",)
    ordering = ("order",)

    def has_content(self, obj):
        return bool(obj.description.strip())
    has_content.boolean = True
    has_content.short_description = "Visible on site (has description)"


@admin.register(Value)
class ValueAdmin(admin.ModelAdmin):
    list_display = ("title", "order")
    list_editable = ("order",)
    ordering = ("order",)


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("person_name", "role", "company", "is_active", "order")
    list_editable = ("is_active", "order")
    ordering = ("order",)


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "is_published", "created_at", "order")
    list_filter = ("category", "is_published")
    list_editable = ("is_published", "order")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("order", "-created_at")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "subject", "created_at", "is_read")
    list_filter = ("is_read", "created_at")
    list_editable = ("is_read",)
    readonly_fields = ("name", "email", "subject", "message", "created_at")
    ordering = ("-created_at",)
