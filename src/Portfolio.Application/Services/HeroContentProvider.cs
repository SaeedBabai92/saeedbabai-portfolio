// Licensed under the MIT License.
// See LICENSE in the project root for license information.
// (c) 2025 Saeed Babai | https://github.com/SaeedBabai92

using System.Threading;
using System.Threading.Tasks;
using Portfolio.Application.Interfaces;
using Portfolio.Contracts.DTOs;

namespace Portfolio.Application.Services;

/// <summary>
///     Provides the portfolio introduction.
/// </summary>
public sealed class HeroContentProvider : IHeroContentProvider
{
    /// <inheritdoc />
    public ValueTask<SampleDto> GetHeroAsync(CancellationToken cancellationToken = default)
    {
        var hero = new SampleDto
        {
            Title = "Saeed Babai",
            Summary = "Ohjelmistokehitys ja testaus",
        };

        return ValueTask.FromResult(hero);
    }
}
