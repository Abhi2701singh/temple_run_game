from .models import Profile

def portfolio_global_context(request):
    """Provides active profile and global site information to all templates."""
    profile = Profile.objects.filter(is_active=True).first()
    if not profile:
        profile = Profile.objects.first()
    return {
        "profile": profile,
    }
